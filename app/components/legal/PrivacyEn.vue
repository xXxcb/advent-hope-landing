<script setup>
const localePath = useLocalePath()
</script>

<template>
  <p class="lead">
    Advent Hope is an app from a North Bay Adventist Church outreach ministry. It brings you a short
    devotion each day, and lets you ask our prayer team for prayer, a call or a Bible study. This page
    explains what we keep about you, who sees it, and how to delete it. It covers the Advent Hope app
    and this website.
  </p>

  <section class="summary">
    <h2>In short</h2>
    <ul>
      <li>You can read devotions without giving us your name.</li>
      <li>Only our prayer team reads your requests.</li>
      <li>We never sell your information or show you ads.</li>
      <li>We share your details with a church only when you ask us to.</li>
      <li>You can delete everything we keep about you, at any time, from the app.</li>
    </ul>
  </section>

  <h2>On your phone</h2>
  <p>
    Your highlights, notes, saved devotions and settings stay on your phone. If you sign in, your
    highlights and notes are also kept with your account, so they follow you to a new phone.
  </p>

  <h2>Your account</h2>
  <p>
    The app starts an account for your phone on its own, without your name, so that answers to your
    requests can find their way back to you. With it, we keep:
  </p>
  <ul>
    <li>your language and the notifications you chose,</li>
    <li>when you last used the app,</li>
    <li>the church closest to you, if you let the app find it,</li>
    <li>the code of the QR card that brought you to the app, if there was one.</li>
  </ul>
  <p>If you sign in with Apple, Google or your email, we also keep the name and email address they share with us.</p>

  <h2>Your requests</h2>
  <p>
    When you ask for prayer, a call or a Bible study, we keep what you wrote and the name, phone number
    or email you gave. The Advent Hope prayer team reads them, and everyone on the team is approved and
    screened before they can see a request. Your phone number and email are only shown to the person who
    answers you and the team’s admins. The team may keep notes about calls and Bible studies, to follow
    up with you.
  </p>

  <h2>Prayers recorded for you</h2>
  <p>
    Prayers are recorded by real people on our team. Before one is sent, background noise is removed
    from the recording and its words are written out. ElevenLabs, a voice service, does both for us.
    The recording is deleted 30 days after it’s sent, unless you save it in the app. The words of the
    prayer stay with your request.
  </p>

  <h2>If you ask a church to contact you</h2>
  <p>
    If you tell us you’d like to give your life to Jesus and ask for a local Adventist church to contact
    you, we share your name, phone number, email and message with the pastor of the church closest to
    you. We only do this when you tick the box that says so, and an admin on our team reviews it first.
    You can withdraw in the app until it has been sent. Once a pastor has it, we can’t take it back, but
    deleting your account deletes our copy.
  </p>

  <h2>Your location</h2>
  <p>
    If you allow it, the app uses your approximate location while you use it, to find the closest church
    and to place the sun on the Today screen. It’s rounded before it’s sent to us, and we don’t store it:
    we only keep which church is closest. If you type a town instead, your phone’s map service, from
    Apple or Google, looks it up.
  </p>

  <h2>Notifications</h2>
  <p>
    To send the notifications you turn on, we keep your phone’s notification address. Notifications are
    delivered through Google’s Firebase Cloud Messaging, and through Apple on an iPhone.
  </p>

  <h2>If the app crashes</h2>
  <p>
    A crash report goes to Google’s Firebase Crashlytics so we can fix the problem: what went wrong in
    the app, and your phone’s model and system version. It doesn’t include your name, your requests or
    your notes.
  </p>

  <h2>Usage statistics</h2>
  <p>
    To see which parts of the app help people, the app counts which screens are opened, and when someone
    finishes setting up the app, opens or plays a devotion, or sends a prayer request. These counts go
    to Google Analytics for Firebase with your phone’s model and system version, the app’s version, your
    language and your rough area (worked out from your internet connection), under a random number
    Firebase gives the app on your phone. They never include your name, what you write, your requests,
    your notes or your exact location. No advertising ID is used, and nothing is used for ads. They
    aren’t linked to your account, so deleting your account doesn’t remove them; Google keeps the
    detailed records for 2 months.
  </p>
  <p>
    The app also tells our own server, not Google, when a devotion is opened, read to the end, played or
    heard to the end, once for each devotion on your phone. Nothing about you or your phone goes with it,
    and you don’t need an account. We only keep how many times each devotion was read and heard each day,
    and our team sees those totals.
  </p>
  <p>
    You can turn them off in the app: go to <strong>You</strong>, then <strong>Settings</strong>, then
    <strong>Share usage statistics</strong>. Phones set to a country of the European Union or the
    European Economic Area always show this switch; elsewhere, our ministry may leave it out of the app.
  </p>

  <h2>This website</h2>
  <p>
    This website has no analytics and no ads. It keeps one cookie, to remember your language. When you
    scan a QR card, we count the scan, but we don’t learn who you are from it. Our servers keep
    standard logs, such as IP addresses, to keep them secure.
  </p>
  <p>
    If you write to us on the support page, your name, email and message are sent by email to the people
    who build and look after the app, so they can answer you. We don’t keep them in our database.
  </p>

  <h2>Who helps us run Advent Hope</h2>
  <p>We use a few services to run the app. They handle your information only to provide their service to us.</p>
  <ul>
    <li>MongoDB Atlas keeps our database.</li>
    <li>Railway runs our servers.</li>
    <li>Cloudflare stores recordings.</li>
    <li>Vercel hosts this website and our team’s admin site.</li>
    <li>An email service sends sign-in codes, support messages and the messages to churches.</li>
    <li>Google Firebase delivers notifications, crash reports and usage statistics.</li>
    <li>ElevenLabs cleans up and writes out recorded prayers.</li>
    <li>Apple and Google sign you in, if you choose to sign in with them.</li>
  </ul>
  <p>Some of these services are in the United States, so your information may be stored or handled there.</p>

  <h2>How long we keep it</h2>
  <p>
    We keep your information until you delete your account. Recordings are the exception: they’re deleted
    30 days after they’re sent, unless you save them. Usage statistics aren’t kept with your account (see
    above).
  </p>

  <h2>Deleting your information</h2>
  <p>
    In the app, go to <strong>You</strong>, then <strong>Settings</strong>, then
    <strong>Delete my account</strong>. This deletes your account, your requests, the prayers recorded for
    you, any request for a church to contact you, and the highlights and notes kept with your account. It
    can’t be undone. What’s saved on your phone stays until you remove the app. You can also
    <NuxtLink :to="localePath('/delete-account')">ask us to delete your account</NuxtLink>.
  </p>

  <h2>Your choices</h2>
  <p>
    You can ask us what we keep about you, and ask us to correct it or delete it, by writing to
    <LegalContact />. You can turn off location and notifications at any time in your phone’s settings,
    and usage statistics in the app’s Settings.
  </p>

  <h2>Changes</h2>
  <p>If we change this policy, we’ll update this page and the date at the top.</p>

  <h2>Contact us</h2>
  <p>
    Write to <LegalContact /> with any question about your privacy.<br>
    Advent Hope, a North Bay Adventist Church outreach ministry, North Bay, Ontario, Canada.
  </p>
</template>
