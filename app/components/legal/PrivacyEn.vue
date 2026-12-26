<script setup>
const localePath = useLocalePath()
</script>

<template>
  <p class="lead">
    Advent Hope is an independent ministry run by Xandr Studios (“we”). It brings you a short devotion
    each day, and lets you ask our prayer team for prayer, a call or a Bible study. This page explains
    what we keep about you, who sees it, and how to delete it. It covers the Advent Hope app and this
    website.
  </p>

  <section class="summary">
    <h2>In short</h2>
    <ul>
      <li>You can read devotions without giving us your name.</li>
      <li>Only our team can see your requests, and we treat what you share about your faith and health with extra care.</li>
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
  <p>
    Our server checks requests, and what you write in a Bible study, for words that may mean someone is
    in danger. If it finds any, our admins are told to look right away, and the app shows you numbers to
    call.
  </p>

  <h2>Your Bible studies</h2>
  <p>
    When you take a Bible study course, we keep your answers, how far you’ve come, the messages between
    you and your mentor, and the calls or visits you plan together. Your mentor and our team’s admins see
    them. Until you have a mentor, the team members who could become yours can see them too.
  </p>
  <p>
    Your mentor is a real person on our team, and can answer you by voice. A voice reply is handled like
    a prayer recorded for you: ElevenLabs removes the background noise and writes out its words, and the
    recording is deleted 30 days after it’s sent. Its words stay in your conversation. If you meet on
    Zoom, Zoom’s own privacy policy covers the call.
  </p>

  <h2>Your faith and your health</h2>
  <p>
    A prayer request, an answer in a Bible study, or telling us you’d like to give your life to Jesus or
    be baptized says something about your faith, and often about your health or your family too. We treat
    this as sensitive information. Only our team sees it, we use it only to answer you and follow up with
    you, and we never share it with a church unless you tell us we may. By sending a request or taking a
    Bible study, you agree to us keeping and using it this way. Share only what you’re comfortable
    sharing.
  </p>

  <h2>Prayers recorded for you</h2>
  <p>
    Prayers are recorded by real people on our team. Before one is sent, background noise is removed
    from the recording and its words are written out. ElevenLabs, a voice service, does both for us.
    The recording is deleted 30 days after it’s sent, unless you save it in the app. The words of the
    prayer stay with your request.
  </p>
  <p>
    We also keep whether you liked a prayer or said thank you for it, and how many times you played it.
    Our team can see this.
  </p>

  <h2>If you ask a church to contact you</h2>
  <p>
    If you tell us you’d like to give your life to Jesus or be baptized, and ask for a local Adventist
    church to contact you, we share your name, phone number, email and message with the pastor of a
    church near you. We only do this when you tick the box that says so, or say yes when your mentor asks
    you, and an admin on our team reviews it first. If you’d rather not, only our team knows. You can
    change your mind until it has been sent, by writing to <LegalContact />. Once a pastor has it, we
    can’t take it back, but deleting your account deletes our copy.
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
    To send the notifications you turn on, we keep your phone’s notification address and its time zone,
    so they come at a good time of day where you are. Notifications are delivered through Google’s
    Firebase Cloud Messaging, and through Apple on an iPhone.
  </p>
  <p>
    Daily encouragement is a verse or a few words from a past devotion, once a day at most. Its title can
    greet you by your first name, if you’ve given us your name: “Checking in, Maria”. That means your
    first name passes through Google, and through Apple on an iPhone, on its way to your phone. If we
    don’t know your name, it says “friend”. No notification includes what you wrote in a request or a
    note.
  </p>
  <p>
    You only get daily encouragement if you allow notifications when the app offers it, or turn it on
    yourself. You can turn each kind of notification on or off at any time in the app: go to
    <strong>You</strong>, then <strong>Settings</strong>, then <strong>Notifications</strong>.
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

  <h2>Who looks after the app</h2>
  <p>
    Xandr Studios built Advent Hope, owns it and runs it, and is responsible for the information
    described on this page. Seventh-day Adventist pastors and members serve on our team, but no church
    owns or runs Advent Hope.
  </p>
  <p>
    Xandr Studios has an owner account on the team, which can open everything described on this page,
    including your requests and Bible studies. It uses it only to run Advent Hope and to fix problems.
  </p>

  <h2>Services we use</h2>
  <p>
    The app only talks to our own server, and to Google and Apple for the things described below. We use
    a few outside services to run it. Each one handles your information only to provide its service to
    us, never for its own advertising. Here is what each one gets.
  </p>

  <div class="services">
    <section class="service">
      <h3>MongoDB Atlas</h3>
      <dl>
        <dt>What for</dt><dd>Keeps our database.</dd>
        <dt>What it gets</dt><dd>Everything we keep about you on our side: your account, your requests, your Bible studies and our team’s notes.</dd>
        <dt>How long</dt><dd>Until you delete your account.</dd>
      </dl>
    </section>
    <section class="service">
      <h3>Railway</h3>
      <dl>
        <dt>What for</dt><dd>Runs our servers.</dd>
        <dt>What it gets</dt><dd>What the app sends to our server as it passes through, and our server logs, which include IP addresses.</dd>
        <dt>How long</dt><dd>Logs are kept as long as Railway’s own policy sets.</dd>
      </dl>
    </section>
    <section class="service">
      <h3>Cloudflare</h3>
      <dl>
        <dt>What for</dt><dd>Stores recordings: prayers and voice replies recorded for you, and the narration of each devotion.</dd>
        <dt>What it gets</dt><dd>The recordings, and nothing else about you.</dd>
        <dt>How long</dt><dd>Prayers and voice replies are deleted 30 days after they’re sent, except prayers you save in the app.</dd>
      </dl>
    </section>
    <section class="service">
      <h3>ElevenLabs</h3>
      <dl>
        <dt>What for</dt><dd>Removes background noise from prayers and voice replies our team records for you, writes out their words, and reads devotions aloud.</dd>
        <dt>What it gets</dt><dd>The recording of a prayer or voice reply, which may mention your first name and what you wrote to us. It never gets your phone number, your email or your account. ElevenLabs doesn’t use our recordings to train its AI.</dd>
        <dt>How long</dt><dd>As long as ElevenLabs’ own policy sets.</dd>
      </dl>
    </section>
    <section class="service">
      <h3>Resend</h3>
      <dl>
        <dt>What for</dt><dd>Sends our emails: sign-in codes, support messages, and the message to a church’s pastor when you ask a church to contact you.</dd>
        <dt>What it gets</dt><dd>Each email: the address it goes to and what it says.</dd>
        <dt>How long</dt><dd>As long as Resend’s own policy sets.</dd>
      </dl>
    </section>
    <section class="service">
      <h3>Google Firebase</h3>
      <dl>
        <dt>What for</dt><dd>Delivers notifications, and receives crash reports and usage statistics.</dd>
        <dt>What it gets</dt><dd>Your phone’s notification address, the notifications we send you, crash reports and usage statistics, as described above. The title of a daily encouragement can include your first name. Firebase never gets the rest of your name, what you wrote in a request, or your notes.</dd>
        <dt>How long</dt><dd>Crash reports for 90 days, and usage statistics for 2 months.</dd>
      </dl>
    </section>
    <section class="service">
      <h3>Vercel</h3>
      <dl>
        <dt>What for</dt><dd>Hosts this website and our team’s admin site.</dd>
        <dt>What it gets</dt><dd>Standard logs of visits to this website, which include IP addresses.</dd>
        <dt>How long</dt><dd>As long as Vercel’s own policy sets.</dd>
      </dl>
    </section>
    <section class="service">
      <h3>Apple and Google sign-in</h3>
      <dl>
        <dt>What for</dt><dd>Sign you in, if you choose to sign in with them.</dd>
        <dt>What it gets</dt><dd>They learn that you signed in to Advent Hope, and share your name and email address with us.</dd>
        <dt>How long</dt><dd>As their own policies set.</dd>
      </dl>
    </section>
  </div>

  <p>
    Bible text comes from API.Bible and bible.helloao.org. Our server asks them for passages, so they
    never receive anything about you.
  </p>
  <p>
    Some of these services are in the United States, so your information may be stored or handled there.
    While it is, US courts and government agencies may be able to require these services to hand it over,
    under US law.
  </p>

  <h2>How long we keep it</h2>
  <p>
    We keep your information until you delete your account. Recordings are the exception: they’re deleted
    30 days after they’re sent, unless you save them. Usage statistics aren’t kept with your account (see
    above).
  </p>
  <p>
    If someone on our team deletes something, such as a request sent by mistake, it stays in a bin our
    admins can restore it from for 30 days, then it’s deleted for good. When you delete your account
    yourself, it’s deleted straight away.
  </p>

  <h2>Keeping it safe</h2>
  <p>
    Everything between the app and our servers is encrypted, and our database and recordings are
    encrypted where they’re stored. Only approved and screened team members can sign in to our admin site,
    with a password and a code from their phone, and they’re signed out after 30 minutes without
    activity. Each one sees only what their work needs: your phone number and email are shown only to the
    person answering you and our admins.
  </p>
  <p>
    No system is perfectly safe. If something ever put your information at risk, we would tell you and
    the Privacy Commissioner, as the law requires.
  </p>

  <h2>Children</h2>
  <p>
    Advent Hope is for people 14 and older. If you’re younger, please ask a parent or guardian before you
    send a request or sign in. If you think a child has sent us information without that, write to us and
    we’ll delete it.
  </p>

  <h2>Deleting your information</h2>
  <p>
    In the app, go to <strong>You</strong>, then <strong>Settings</strong>, then
    <strong>Delete my account</strong>. This deletes your account, your requests, your Bible studies, the
    prayers recorded for you, any request for a church to contact you, and the highlights and notes kept
    with your account. It can’t be undone. What’s saved on your phone stays until you remove the app. You can also
    <NuxtLink :to="localePath('/delete-account')">ask us to delete your account</NuxtLink>.
  </p>

  <h2>Your choices</h2>
  <p>
    You can ask us what we keep about you, and ask us to correct it or delete it, by writing to
    <LegalContact />. We’ll answer within 30 days. You can withdraw your consent at any time by deleting
    your account or writing to us. You can turn off location and notifications at any time in your
    phone’s settings, and usage statistics in the app’s Settings.
  </p>
  <p>
    If you’re not satisfied with how we handled your information, you can complain to the
    <a href="https://www.priv.gc.ca" target="_blank" rel="noopener">Office of the Privacy Commissioner of Canada</a>,
    or, in Quebec, the
    <a href="https://www.cai.gouv.qc.ca" target="_blank" rel="noopener">Commission d’accès à l’information</a>.
  </p>

  <h2>Changes</h2>
  <p>If we change this policy, we’ll update this page and the date at the top.</p>

  <h2>Contact us</h2>
  <p>
    Write to <LegalContact /> with any question about your privacy.<br>
    Advent Hope, an independent ministry run by Xandr Studios, Canada.
  </p>
</template>
