<script setup>
const localePath = useLocalePath()
</script>

<template>
  <p class="lead">
    You can delete your Advent Hope account, and everything we keep about you, at any time.
  </p>

  <h2>In the app</h2>
  <ol>
    <li>Open Advent Hope and go to the <strong>You</strong> tab.</li>
    <li>Tap <strong>Settings</strong>.</li>
    <li>Tap <strong>Delete my account</strong>, then confirm.</li>
  </ol>
  <p>Your account is deleted straight away.</p>

  <h2>Without the app</h2>
  <p>Write to <LegalContact /> with “Delete my account” as the subject.</p>
  <ul>
    <li>If you signed in, send it from the email address you signed in with.</li>
    <li>
      If you never signed in, your account has no name or email. Tell us the name, phone number or email
      you gave with your requests, so we can find them.
    </li>
  </ul>
  <p>We’ll write back when it’s done.</p>

  <h2>What’s deleted</h2>
  <ul>
    <li>your account and the ways you signed in,</li>
    <li>your prayer, call and Bible study requests, and our team’s notes about them,</li>
    <li>the prayers recorded for you,</li>
    <li>any request for a church to contact you,</li>
    <li>the highlights and notes kept with your account.</li>
  </ul>

  <h2>What stays</h2>
  <ul>
    <li>What’s saved on your phone (highlights, notes, saved devotions and settings) stays until you remove the app.</li>
    <li>
      If you asked a church to contact you and we had already sent your details, the pastor still has
      them. Our copy is deleted.
    </li>
    <li>Counts, such as how many people installed the app from a QR card, stay. They don’t include anything about you.</li>
  </ul>
  <p>
    Our <NuxtLink :to="localePath('/privacy')">privacy policy</NuxtLink> explains everything we keep.
  </p>
</template>
