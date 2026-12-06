<script setup>
/**
 * The form on /support. It posts to the API (POST /api/v1/support), which emails the message.
 * Bot checks: a hidden field, and a proof of work (utils/support.js) solved in the background
 * as soon as someone starts filling in the form.
 */
const { t, locale } = useI18n()
const localePath = useLocalePath()
const { apiUrl } = useRuntimeConfig().public

// The API refuses a form sent less than 3 seconds after its challenge was issued.
const MIN_MS = 3500
// A challenge lasts an hour: get a new one well before then.
const MAX_AGE_MS = 45 * 60 * 1000

const form = reactive({ name: '', email: '', message: '', website: '' })
const status = ref('idle') // idle, sending or sent
const error = ref('')
const sentTo = ref('')
const sentHeading = ref(null)

/** @type {{ fetchedAt: number, proof: Promise<{ salt: string, number: number, signature: string }> } | null} */
let prepared = null

function prepare() {
  if (prepared && Date.now() - prepared.fetchedAt < MAX_AGE_MS) return prepared
  const proof = $fetch(`${apiUrl}/api/v1/support/challenge`).then(async (challenge) => {
    const number = await solveChallenge(challenge)
    if (number === null) throw new Error('No solution to the challenge')
    return { salt: challenge.salt, number, signature: challenge.signature }
  })
  const attempt = { fetchedAt: Date.now(), proof }
  // A failed fetch is retried on the next send.
  proof.catch(() => {
    if (prepared === attempt) prepared = null
  })
  prepared = attempt
  return attempt
}

async function submit() {
  if (status.value === 'sending') return
  status.value = 'sending'
  error.value = ''
  try {
    const { fetchedAt, proof } = prepare()
    const solved = await proof
    const wait = MIN_MS - (Date.now() - fetchedAt)
    if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait))
    await $fetch(`${apiUrl}/api/v1/support`, {
      method: 'POST',
      body: { ...form, language: locale.value, proof: solved },
    })
    // Each proof works once
    prepared = null
    sentTo.value = form.email.trim()
    Object.assign(form, { name: '', email: '', message: '' })
    status.value = 'sent'
    await nextTick()
    sentHeading.value?.focus()
  } catch (failure) {
    const key = supportError(failure?.statusCode, failure?.data?.problem)
    if (key === 'expired') prepared = null
    error.value = t(`support.errors.${key}`)
    status.value = 'idle'
  }
}

function writeAnother() {
  status.value = 'idle'
  error.value = ''
}
</script>

<template>
  <div class="support-form">
    <div v-if="status === 'sent'" class="support-form__sent" role="status">
      <h2 ref="sentHeading" tabindex="-1">{{ t('support.sentTitle') }}</h2>
      <p>{{ t('support.sentBody', { email: sentTo }) }}</p>
      <button type="button" class="support-form__another" @click="writeAnother">{{ t('support.another') }}</button>
    </div>

    <form v-else class="support-form__form" @submit.prevent="submit" @focusin.once="prepare">
      <div class="field">
        <label for="support-name">{{ t('support.name') }}</label>
        <input id="support-name" v-model="form.name" name="name" type="text" autocomplete="name" required maxlength="100">
      </div>

      <div class="field">
        <label for="support-email">{{ t('support.email') }}</label>
        <input
          id="support-email"
          v-model="form.email"
          name="email"
          type="email"
          autocomplete="email"
          required
          maxlength="200"
          aria-describedby="support-email-hint"
        >
        <p id="support-email-hint" class="field__hint">{{ t('support.emailHint') }}</p>
      </div>

      <div class="field">
        <label for="support-message">{{ t('support.message') }}</label>
        <textarea
          id="support-message"
          v-model="form.message"
          name="message"
          rows="7"
          required
          minlength="10"
          maxlength="5000"
          aria-describedby="support-message-hint"
        />
        <p id="support-message-hint" class="field__hint">{{ t('support.messageHint') }}</p>
      </div>

      <!-- Hidden from people. A bot that fills it in is told "sent" and nothing goes out. -->
      <div class="support-form__trap" aria-hidden="true">
        <label for="support-website">Website</label>
        <input id="support-website" v-model="form.website" name="website" type="text" tabindex="-1" autocomplete="off">
      </div>

      <p v-if="error" class="support-form__error" role="alert">{{ error }}</p>

      <div class="support-form__actions">
        <button type="submit" class="support-form__send" :disabled="status === 'sending'">
          {{ status === 'sending' ? t('support.sending') : t('support.send') }}
        </button>
        <i18n-t keypath="support.privacy" tag="p" class="support-form__privacy" scope="global">
          <template #link>
            <NuxtLink :to="localePath('/privacy')">{{ t('support.privacyLink') }}</NuxtLink>
          </template>
        </i18n-t>
      </div>
    </form>
  </div>
</template>

<style scoped>
.support-form { margin-top: 36px; }

.support-form__form {
  position: relative;
  display: grid;
  gap: 24px;
}

.field {
  display: grid;
  gap: 8px;
}

.field label {
  font-weight: 600;
  font-size: 16px;
  color: var(--teal-deep);
}

.field input,
.field textarea {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #7D8C86;
  border-radius: 12px;
  background: #FFFFFF;
  font: inherit;
  font-size: 16px;
  line-height: 1.5;
  color: var(--teal-deep);
}

.field textarea {
  min-height: 180px;
  resize: vertical;
}

.field input:focus-visible,
.field textarea:focus-visible {
  outline: 2px solid var(--teal);
  outline-offset: 1px;
  border-color: var(--teal);
}

.field .field__hint {
  margin: 0;
  font-size: 14px;
  line-height: 1.5;
}

.support-form__trap {
  position: absolute;
  left: -10000px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

.support-form .support-form__error {
  margin: 0;
  padding: 14px 18px;
  border-radius: 12px;
  background: #FBEAE5;
  color: #8A2B12;
  font-size: 16px;
}

.support-form__actions {
  display: grid;
  gap: 14px;
  justify-items: start;
}

.support-form__send {
  min-height: 48px;
  padding: 0 28px;
  border: 0;
  border-radius: 24px;
  background: var(--olive-deep);
  color: #FFFFFF;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}

.support-form__send:hover { background: var(--teal); }
.support-form__send:disabled { opacity: 0.75; cursor: progress; }

.support-form .support-form__privacy {
  margin: 0;
  font-size: 14px;
  line-height: 1.5;
}

.support-form__sent {
  padding: 28px;
  border-radius: 20px;
  background: var(--pale-olive);
}

.support-form__sent h2 { margin-top: 0; }
.support-form__sent h2:focus { outline: none; }

.support-form__another {
  min-height: 44px;
  padding: 0 22px;
  border: 1px solid var(--teal);
  border-radius: 22px;
  background: transparent;
  color: var(--teal);
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}

.support-form__another:hover { background: var(--teal); color: #FFFFFF; }

@media (max-width: 640px) {
  .support-form__sent { padding: 22px; }
}
</style>
