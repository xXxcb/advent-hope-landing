<script setup>
const localePath = useLocalePath()
</script>

<template>
  <p class="lead">
    Advent Hope est une application d’un ministère de rayonnement de l’Église adventiste de North Bay.
    Elle vous offre une courte méditation chaque jour et vous permet de demander à notre équipe de prière
    une prière, un appel ou une étude biblique. Cette page explique ce que nous conservons à votre sujet,
    qui le voit et comment le supprimer. Elle s’applique à l’application Advent Hope et à ce site.
  </p>

  <section class="summary">
    <h2>En bref</h2>
    <ul>
      <li>Vous pouvez lire les méditations sans nous donner votre nom.</li>
      <li>Seule notre équipe de prière lit vos demandes.</li>
      <li>Nous ne vendons jamais vos renseignements et ne vous montrons aucune publicité.</li>
      <li>Nous ne transmettons vos coordonnées à une Église que si vous nous le demandez.</li>
      <li>Vous pouvez supprimer tout ce que nous conservons à votre sujet, en tout temps, depuis l’application.</li>
    </ul>
  </section>

  <h2>Sur votre téléphone</h2>
  <p>
    Vos surlignages, vos notes, vos méditations enregistrées et vos réglages restent sur votre téléphone.
    Si vous vous connectez, vos surlignages et vos notes sont aussi gardés avec votre compte, pour vous
    suivre sur un nouveau téléphone.
  </p>

  <h2>Votre compte</h2>
  <p>
    L’application crée d’elle-même un compte pour votre téléphone, sans votre nom, pour que les réponses à
    vos demandes vous parviennent. Avec ce compte, nous conservons :
  </p>
  <ul>
    <li>votre langue et les notifications choisies,</li>
    <li>la dernière fois que vous avez utilisé l’application,</li>
    <li>l’Église la plus proche de chez vous, si vous laissez l’application la trouver,</li>
    <li>le code de la carte QR qui vous a mené à l’application, s’il y en a une.</li>
  </ul>
  <p>
    Si vous vous connectez avec Apple, Google ou votre adresse courriel, nous conservons aussi le nom et
    l’adresse courriel qu’ils nous transmettent.
  </p>

  <h2>Vos demandes</h2>
  <p>
    Quand vous demandez une prière, un appel ou une étude biblique, nous gardons ce que vous avez écrit et
    le nom, le numéro de téléphone ou l’adresse courriel que vous avez donnés. L’équipe de prière
    d’Advent Hope les lit, et chaque membre de l’équipe est approuvé et vérifié avant de pouvoir voir une
    demande. Votre numéro et votre adresse courriel ne sont montrés qu’à la personne qui vous répond et
    aux administrateurs de l’équipe. L’équipe peut garder des notes sur les appels et les études bibliques,
    pour assurer un suivi.
  </p>

  <h2>Les prières enregistrées pour vous</h2>
  <p>
    Les prières sont enregistrées par de vraies personnes de notre équipe. Avant l’envoi, le bruit de fond
    est retiré de l’enregistrement et ses mots sont transcrits. ElevenLabs, un service vocal, fait les
    deux pour nous. L’enregistrement est supprimé 30 jours après son envoi, sauf si vous le gardez dans
    l’application. Les mots de la prière restent avec votre demande.
  </p>

  <h2>Si vous demandez qu’une Église vous contacte</h2>
  <p>
    Si vous nous dites que vous souhaitez donner votre vie à Jésus et demandez qu’une Église adventiste de
    votre région vous contacte, nous transmettons votre nom, votre numéro de téléphone, votre adresse
    courriel et votre message au pasteur de l’Église la plus proche de chez vous. Nous le faisons seulement
    si vous cochez la case prévue à cet effet, et un administrateur de notre équipe vérifie la demande
    d’abord. Vous pouvez la retirer dans l’application tant qu’elle n’a pas été envoyée. Une fois que le
    pasteur l’a reçue, nous ne pouvons pas la reprendre, mais la suppression de votre compte supprime
    notre copie.
  </p>

  <h2>Votre position</h2>
  <p>
    Si vous l’autorisez, l’application utilise votre position approximative pendant que vous l’utilisez,
    pour trouver l’Église la plus proche et placer le soleil sur l’écran Aujourd’hui. Elle est arrondie
    avant de nous être envoyée, et nous ne la conservons pas : nous gardons seulement l’Église la plus
    proche. Si vous tapez plutôt le nom d’une ville, c’est le service de cartes de votre téléphone, d’Apple
    ou de Google, qui la trouve.
  </p>

  <h2>Notifications</h2>
  <p>
    Pour envoyer les notifications que vous activez, nous conservons l’adresse de notification de votre
    téléphone. Les notifications passent par Firebase Cloud Messaging de Google, et par Apple sur un
    iPhone.
  </p>

  <h2>Si l’application plante</h2>
  <p>
    Un rapport de plantage est envoyé à Firebase Crashlytics, de Google, pour que nous puissions corriger
    le problème : ce qui n’a pas fonctionné dans l’application, le modèle de votre téléphone et la version
    de son système. Il ne contient ni votre nom, ni vos demandes, ni vos notes.
  </p>

  <h2>Statistiques d’utilisation</h2>
  <p>
    Pour savoir quelles parties de l’application aident les gens, l’application compte les écrans
    ouverts, et quand quelqu’un finit de configurer l’application, ouvre ou écoute une méditation, ou
    envoie une demande de prière. Ces chiffres vont à Google Analytics pour Firebase avec le modèle de
    votre téléphone et la version de son système, la version de l’application, votre langue et votre
    région approximative (déduite de votre connexion Internet), sous un numéro au hasard que Firebase
    donne à l’application sur votre téléphone. Ils ne contiennent jamais votre nom, ce que vous écrivez,
    vos demandes, vos notes ni votre position exacte. Aucun identifiant publicitaire n’est utilisé, et
    rien ne sert à de la publicité. Ils ne sont pas liés à votre compte : supprimer votre compte ne les
    efface pas, et Google garde le détail 2 mois.
  </p>
  <p>
    L’application indique aussi à notre propre serveur, et non à Google, quand une méditation est ouverte,
    lue jusqu’au bout, écoutée ou entendue jusqu’au bout, une seule fois pour chaque méditation sur votre
    téléphone. Rien sur vous ni sur votre téléphone n’est envoyé avec, et aucun compte n’est nécessaire.
    Nous gardons seulement combien de fois chaque méditation a été lue et écoutée chaque jour, et notre
    équipe voit ces totaux.
  </p>
  <p>
    Vous pouvez les désactiver dans l’application : allez dans <strong>Moi</strong>, puis
    <strong>Paramètres</strong>, puis <strong>Partager les statistiques d’utilisation</strong>. Les
    téléphones réglés sur un pays de l’Union européenne ou de l’Espace économique européen affichent
    toujours ce bouton ; ailleurs, notre ministère peut choisir de ne pas l’afficher.
  </p>

  <h2>Ce site</h2>
  <p>
    Ce site n’utilise ni outil d’analyse ni publicité. Il garde un seul témoin (cookie), pour se souvenir
    de votre langue. Quand vous balayez une carte QR, nous comptons le balayage, mais il ne nous apprend
    pas qui vous êtes. Nos serveurs gardent des journaux habituels, comme les adresses IP, pour leur
    sécurité.
  </p>
  <p>
    Si vous nous écrivez sur la page d’assistance, votre nom, votre courriel et votre message sont envoyés
    par courriel aux personnes qui conçoivent et entretiennent l’application, pour qu’elles puissent vous
    répondre. Nous ne les gardons pas dans notre base de données.
  </p>

  <h2>Les services qui nous aident</h2>
  <p>
    Nous utilisons quelques services pour faire fonctionner l’application. Ils traitent vos renseignements
    seulement pour nous fournir leur service.
  </p>
  <ul>
    <li>MongoDB Atlas conserve notre base de données.</li>
    <li>Railway fait fonctionner nos serveurs.</li>
    <li>Cloudflare stocke les enregistrements.</li>
    <li>Vercel héberge ce site et le site d’administration de notre équipe.</li>
    <li>Un service de courriel envoie les codes de connexion, les messages d’assistance et les messages aux Églises.</li>
    <li>Google Firebase envoie les notifications et reçoit les rapports de plantage et les statistiques d’utilisation.</li>
    <li>ElevenLabs nettoie et transcrit les prières enregistrées.</li>
    <li>Apple et Google vous connectent, si vous choisissez de vous connecter avec eux.</li>
  </ul>
  <p>
    Certains de ces services sont aux États-Unis : vos renseignements peuvent donc y être conservés ou
    traités.
  </p>

  <h2>Combien de temps nous les gardons</h2>
  <p>
    Nous gardons vos renseignements jusqu’à ce que vous supprimiez votre compte. Seule exception : les
    enregistrements sont supprimés 30 jours après leur envoi, sauf si vous les gardez. Les statistiques
    d’utilisation ne sont pas gardées avec votre compte (voir plus haut).
  </p>

  <h2>Supprimer vos renseignements</h2>
  <p>
    Dans l’application, allez dans <strong>Moi</strong>, puis <strong>Paramètres</strong>, puis
    <strong>Supprimer mon compte</strong>. Cela supprime votre compte, vos demandes, les prières
    enregistrées pour vous, toute demande de contact d’une Église, ainsi que les surlignages et les notes
    gardés avec votre compte. C’est définitif. Ce qui est enregistré sur votre téléphone reste jusqu’à ce
    que vous supprimiez l’application. Vous pouvez aussi
    <NuxtLink :to="localePath('/delete-account')">nous demander de supprimer votre compte</NuxtLink>.
  </p>

  <h2>Vos choix</h2>
  <p>
    Vous pouvez nous demander ce que nous conservons à votre sujet, et nous demander de le corriger ou de
    le supprimer, en écrivant à <LegalContact />. Vous pouvez désactiver la localisation et les
    notifications en tout temps dans les réglages de votre téléphone, et les statistiques d’utilisation
    dans les Paramètres de l’application.
  </p>

  <h2>Changements</h2>
  <p>Si nous modifions cette politique, nous mettrons à jour cette page et la date en haut.</p>

  <h2>Nous joindre</h2>
  <p>
    Écrivez à <LegalContact /> pour toute question sur votre vie privée.<br>
    Advent Hope, un ministère de rayonnement de l’Église adventiste de North Bay, North Bay (Ontario),
    Canada.
  </p>
</template>
