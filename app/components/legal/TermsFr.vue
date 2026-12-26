<script setup>
const localePath = useLocalePath()
</script>

<template>
  <p class="lead">
    Ces conditions s’appliquent à l’application Advent Hope et à ce site. Advent Hope est un ministère
    indépendant dirigé par Xandr Studios (« nous »). Il n’appartient à aucune Église et n’est dirigé par
    aucune. En utilisant l’application, vous acceptez ces conditions.
  </p>

  <h2>Ce qu’est Advent Hope</h2>
  <p>
    Une courte méditation à lire ou à écouter chaque jour, un moyen de demander à notre équipe de prière
    une prière, un appel ou une étude biblique, et l’Église adventiste du septième jour la plus proche de
    chez vous.
  </p>

  <h2>Pas pour les urgences</h2>
  <p>
    Notre équipe de prière prie avec vous et pour vous. Ce n’est pas un service d’urgence, médical, de
    counseling ou juridique, et une réponse peut prendre du temps. <strong>Si vous ou quelqu’un d’autre
    êtes en danger, appelez le numéro d’urgence de votre région : le 911 au Canada et aux États-Unis, le
    119 en Jamaïque.</strong>
  </p>

  <h2>Utiliser l’application avec bienveillance</h2>
  <p>N’utilisez pas Advent Hope pour :</p>
  <ul>
    <li>envoyer quoi que ce soit de menaçant, d’injurieux ou de haineux,</li>
    <li>vous faire passer pour quelqu’un d’autre, ou donner les coordonnées d’une autre personne sans sa permission,</li>
    <li>tenter de briser l’application, de la surcharger ou d’accéder à des parties qui ne sont pas les vôtres.</li>
  </ul>
  <p>Si quelqu’un le fait, nous pouvons cesser de répondre à ses demandes ou fermer son compte.</p>

  <h2>Vos demandes</h2>
  <p>
    Ce que vous nous écrivez vous appartient. Vous permettez à notre équipe de prière de le lire et de s’en
    servir pour prier pour vous et vous répondre. Notre
    <NuxtLink :to="localePath('/privacy')">politique de confidentialité</NuxtLink> explique qui voit quoi.
  </p>

  <h2>Prières et méditations</h2>
  <p>
    Les prières qui vous sont envoyées sont enregistrées par de vraies personnes de notre équipe. La voix
    qui lit les méditations est créée par l’IA.
  </p>

  <h2>Le texte biblique</h2>
  <p>
    Les versions de la Bible appartiennent à leurs éditeurs, et leurs mentions sont dans l’application,
    sous <strong>Licences</strong>. Certaines versions ne peuvent pas être copiées ni partagées : quand vous
    partagez un verset de l’une d’elles, l’application partage le même verset dans une autre version.
  </p>

  <h2>Les Églises</h2>
  <p>
    L’application montre des Églises adventistes du septième jour tirées de répertoires d’Églises. Chaque
    Église est distincte d’Advent Hope : si vous demandez à l’une d’elles de vous contacter, elle est
    responsable de la façon dont elle le fait. Nous veillons à garder les renseignements des Églises à
    jour, mais les heures de culte et les coordonnées peuvent changer.
  </p>

  <h2>L’application telle qu’elle est</h2>
  <p>
    Nous travaillons à garder Advent Hope fonctionnelle et exacte, mais nous ne pouvons pas promettre
    qu’elle sera toujours disponible ou sans erreur. Nous pouvons modifier ou arrêter certaines de ses
    parties.
  </p>

  <h2>Votre compte</h2>
  <p>
    Advent Hope s’adresse aux personnes de 14 ans et plus. Si vous êtes plus jeune, demandez à un parent
    ou à un tuteur avant d’envoyer une demande ou de vous connecter.
  </p>
  <p>
    Vous pouvez <NuxtLink :to="localePath('/delete-account')">supprimer votre compte</NuxtLink> en tout
    temps.
  </p>

  <h2>Changements à ces conditions</h2>
  <p>
    Si nous modifions ces conditions, nous mettrons à jour cette page et la date en haut. Utiliser
    l’application après un changement signifie que vous acceptez les nouvelles conditions.
  </p>

  <h2>Nous joindre</h2>
  <p>Écrivez à <LegalContact /> pour toute question sur ces conditions.</p>
</template>
