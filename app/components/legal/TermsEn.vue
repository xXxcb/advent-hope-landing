<script setup>
const localePath = useLocalePath()
</script>

<template>
  <p class="lead">
    These terms are for using the Advent Hope app and this website. Advent Hope is an independent
    ministry run by Xandr Studios (“we”). No church owns or runs it. By using the app, you agree to these
    terms.
  </p>

  <h2>What Advent Hope is</h2>
  <p>
    A short devotion to read or listen to each day, a way to ask our prayer team for prayer, a call or a
    Bible study, and the Seventh-day Adventist church closest to you.
  </p>

  <h2>Not for emergencies</h2>
  <p>
    Our prayer team prays with you and for you. It isn’t an emergency, medical, counselling or legal
    service, and an answer can take time. <strong>If you or someone else is in danger, call your local
    emergency number: 911 in Canada and the United States, 119 in Jamaica.</strong>
  </p>

  <h2>Using the app kindly</h2>
  <p>Please don’t use Advent Hope to:</p>
  <ul>
    <li>send anything threatening, abusive or hateful,</li>
    <li>pretend to be someone else, or give someone else’s details without their permission,</li>
    <li>try to break the app, overload it, or get into parts of it that aren’t yours.</li>
  </ul>
  <p>If someone does, we may stop answering their requests or close their account.</p>

  <h2>Your requests</h2>
  <p>
    What you write to us stays yours. You let our prayer team read it, and use it to pray for you and to
    answer you. Our <NuxtLink :to="localePath('/privacy')">privacy policy</NuxtLink> explains who sees
    what.
  </p>

  <h2>Prayers and devotions</h2>
  <p>
    The prayers sent to you are recorded by real people on our team. The voice that reads devotions aloud
    is made with AI.
  </p>

  <h2>Bible text</h2>
  <p>
    Bible versions belong to their publishers, and their notices are in the app under
    <strong>Licences</strong>. Some versions can’t be copied or shared, so when you share a verse from one
    of them, the app shares the same verse from another version.
  </p>

  <h2>Churches</h2>
  <p>
    The app shows Seventh-day Adventist churches from church directories. Each church is separate from
    Advent Hope: if you ask one to contact you, it’s responsible for how it does so. We work to keep
    church details right, but service times and contacts can change.
  </p>

  <h2>The app as it is</h2>
  <p>
    We work to keep Advent Hope running and correct, but we can’t promise it will always be available or
    free of mistakes. We may change or stop parts of it.
  </p>

  <h2>Your account</h2>
  <p>
    Advent Hope is for people 14 and older. If you’re younger, please ask a parent or guardian before you
    send a request or sign in.
  </p>
  <p>
    You can <NuxtLink :to="localePath('/delete-account')">delete your account</NuxtLink> at any time.
  </p>

  <h2>Changes to these terms</h2>
  <p>
    If we change these terms, we’ll update this page and the date at the top. Using the app after a
    change means you accept the new terms.
  </p>

  <h2>Contact us</h2>
  <p>Write to <LegalContact /> with any question about these terms.</p>
</template>
