<script setup>
const localePath = useLocalePath()
</script>

<template>
  <p class="lead">
    Vous pouvez supprimer votre compte Advent Hope, et tout ce que nous conservons à votre sujet, en tout
    temps.
  </p>

  <h2>Dans l’application</h2>
  <ol>
    <li>Ouvrez Advent Hope et allez dans l’onglet <strong>Moi</strong>.</li>
    <li>Touchez <strong>Paramètres</strong>.</li>
    <li>Touchez <strong>Supprimer mon compte</strong>, puis confirmez.</li>
  </ol>
  <p>Votre compte est supprimé immédiatement.</p>

  <h2>Sans l’application</h2>
  <p>Écrivez à <LegalContact /> avec « Supprimer mon compte » comme objet.</p>
  <ul>
    <li>Si vous vous êtes connecté, écrivez depuis l’adresse courriel utilisée pour vous connecter.</li>
    <li>
      Si vous ne vous êtes jamais connecté, votre compte n’a ni nom ni adresse courriel. Donnez-nous le nom,
      le numéro de téléphone ou l’adresse courriel inscrits dans vos demandes, pour que nous puissions les
      retrouver.
    </li>
  </ul>
  <p>Nous vous répondrons une fois la suppression faite.</p>

  <h2>Ce qui est supprimé</h2>
  <ul>
    <li>votre compte et vos moyens de connexion,</li>
    <li>vos demandes de prière, d’appel et d’étude biblique, et les notes de notre équipe à leur sujet,</li>
    <li>les prières enregistrées pour vous,</li>
    <li>toute demande de contact d’une Église,</li>
    <li>les surlignages et les notes gardés avec votre compte.</li>
  </ul>

  <h2>Ce qui reste</h2>
  <ul>
    <li>
      Ce qui est enregistré sur votre téléphone (surlignages, notes, méditations enregistrées et réglages)
      reste jusqu’à ce que vous supprimiez l’application.
    </li>
    <li>
      Si vous avez demandé qu’une Église vous contacte et que nous avions déjà transmis vos coordonnées,
      le pasteur les a toujours. Notre copie est supprimée.
    </li>
    <li>
      Les totaux, comme le nombre de personnes qui ont installé l’application à partir d’une carte QR,
      restent. Ils ne contiennent rien à votre sujet.
    </li>
  </ul>
  <p>
    Notre <NuxtLink :to="localePath('/privacy')">politique de confidentialité</NuxtLink> explique tout ce
    que nous conservons.
  </p>
</template>
