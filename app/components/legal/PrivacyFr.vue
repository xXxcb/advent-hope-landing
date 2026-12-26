<script setup>
const localePath = useLocalePath()
</script>

<template>
  <p class="lead">
    Advent Hope est un ministère indépendant dirigé par Xandr Studios (« nous »). L’application vous
    offre une courte méditation chaque jour et vous permet de demander à notre équipe de prière une
    prière, un appel ou une étude biblique. Cette page explique ce que nous conservons à votre sujet,
    qui le voit et comment le supprimer. Elle s’applique à l’application Advent Hope et à ce site.
  </p>

  <section class="summary">
    <h2>En bref</h2>
    <ul>
      <li>Vous pouvez lire les méditations sans nous donner votre nom.</li>
      <li>Seule notre équipe peut voir vos demandes, et ce que vous confiez sur votre foi et votre santé est traité avec un soin particulier.</li>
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
  <p>
    Notre serveur vérifie si les demandes, et ce que vous écrivez dans une étude biblique, contiennent des
    mots pouvant indiquer que quelqu’un est en danger. Si c’est le cas, nos administrateurs sont avertis
    pour y regarder tout de suite, et l’application vous montre des numéros à appeler.
  </p>

  <h2>Vos études bibliques</h2>
  <p>
    Quand vous suivez un cours biblique, nous gardons vos réponses, votre progression, les messages entre
    vous et votre mentor, et les appels ou les visites que vous prévoyez ensemble. Votre mentor et les
    administrateurs de notre équipe les voient. Tant que vous n’avez pas de mentor, les membres de
    l’équipe qui pourraient le devenir peuvent aussi les voir.
  </p>
  <p>
    Votre mentor est une vraie personne de notre équipe, et peut vous répondre de vive voix. Une réponse
    vocale est traitée comme une prière enregistrée pour vous : ElevenLabs retire le bruit de fond et en
    écrit les mots, et l’enregistrement est supprimé 30 jours après son envoi. Ses mots restent dans votre
    conversation. Si vous vous rencontrez sur Zoom, c’est la politique de confidentialité de Zoom qui
    s’applique à l’appel.
  </p>

  <h2>Votre foi et votre santé</h2>
  <p>
    Une demande de prière, une réponse dans une étude biblique, ou le fait de nous dire que vous aimeriez
    donner votre vie à Jésus ou vous faire baptiser, dit quelque chose de votre foi, et souvent aussi de
    votre santé ou de votre famille. Nous traitons ces renseignements comme sensibles. Seule notre équipe
    les voit, nous les utilisons seulement pour vous répondre et assurer un suivi, et nous ne les
    transmettons jamais à une Église sans votre accord. En envoyant une demande ou en suivant une étude
    biblique, vous acceptez que nous les conservions et les utilisions ainsi. Ne confiez que ce que vous
    êtes à l’aise de confier.
  </p>

  <h2>Les prières enregistrées pour vous</h2>
  <p>
    Les prières sont enregistrées par de vraies personnes de notre équipe. Avant l’envoi, le bruit de fond
    est retiré de l’enregistrement et ses mots sont transcrits. ElevenLabs, un service vocal, fait les
    deux pour nous. L’enregistrement est supprimé 30 jours après son envoi, sauf si vous le gardez dans
    l’application. Les mots de la prière restent avec votre demande.
  </p>
  <p>
    Nous gardons aussi le fait que vous avez aimé une prière ou dit merci pour elle, et combien de fois
    vous l’avez écoutée. Notre équipe peut le voir.
  </p>

  <h2>Si vous demandez qu’une Église vous contacte</h2>
  <p>
    Si vous nous dites que vous souhaitez donner votre vie à Jésus ou vous faire baptiser, et demandez
    qu’une Église adventiste de votre région vous contacte, nous transmettons votre nom, votre numéro de
    téléphone, votre adresse courriel et votre message au pasteur d’une Église près de chez vous. Nous le
    faisons seulement si vous cochez la case prévue à cet effet, ou si vous dites oui quand votre mentor
    vous le demande, et un administrateur de notre équipe vérifie la demande d’abord. Si vous préférez que
    non, seule notre équipe le sait. Vous pouvez changer d’avis tant que la demande n’a pas été envoyée,
    en écrivant à <LegalContact />. Une fois que le pasteur l’a reçue, nous ne pouvons pas la reprendre,
    mais la suppression de votre compte supprime notre copie.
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
    téléphone et son fuseau horaire, pour qu’elles arrivent à un bon moment de la journée là où vous
    êtes. Les notifications passent par Firebase Cloud Messaging de Google, et par Apple sur un iPhone.
  </p>
  <p>
    L’encouragement du jour est un verset ou quelques mots tirés d’une méditation passée, une fois par
    jour au plus. Son titre peut vous saluer par votre prénom, si vous nous avez donné votre nom :
    « On pense à vous, Maria ». Votre prénom passe alors par Google, et par Apple sur un iPhone, avant
    d’arriver sur votre téléphone. Si nous ne connaissons pas votre nom, il dit « cher ami ». Aucune
    notification ne contient ce que vous avez écrit dans une demande ou une note.
  </p>
  <p>
    Vous ne recevez l’encouragement du jour que si vous autorisez les notifications quand l’application
    le propose, ou si vous l’activez vous-même. Vous pouvez activer ou désactiver chaque type de
    notification en tout temps dans l’application : allez dans <strong>Moi</strong>, puis
    <strong>Paramètres</strong>, puis <strong>Notifications</strong>.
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

  <h2>Qui s’occupe de l’application</h2>
  <p>
    Xandr Studios a créé Advent Hope, en est propriétaire, le dirige et est responsable des
    renseignements décrits sur cette page. Des pasteurs et des membres de l’Église adventiste du septième
    jour servent dans notre équipe, mais Advent Hope n’appartient à aucune Église et n’est dirigé par
    aucune.
  </p>
  <p>
    Le compte de propriétaire de Xandr Studios dans l’équipe donne accès à tout ce qui est décrit sur
    cette page, y compris vos demandes et vos études bibliques. Xandr Studios s’en sert seulement pour
    faire fonctionner Advent Hope et corriger les problèmes.
  </p>

  <h2>Les services que nous utilisons</h2>
  <p>
    L’application ne communique qu’avec notre propre serveur, ainsi qu’avec Google et Apple pour ce qui
    est décrit plus bas. Nous utilisons quelques services externes pour la faire fonctionner. Chacun
    traite vos renseignements seulement pour nous fournir son service, jamais pour sa propre publicité.
    Voici ce que chacun reçoit.
  </p>

  <div class="services">
    <section class="service">
      <h3>MongoDB Atlas</h3>
      <dl>
        <dt>À quoi il sert</dt><dd>Il conserve notre base de données.</dd>
        <dt>Ce qu’il reçoit</dt><dd>Tout ce que nous conservons à votre sujet de notre côté : votre compte, vos demandes, vos études bibliques et les notes de notre équipe.</dd>
        <dt>Combien de temps</dt><dd>Jusqu’à ce que vous supprimiez votre compte.</dd>
      </dl>
    </section>
    <section class="service">
      <h3>Railway</h3>
      <dl>
        <dt>À quoi il sert</dt><dd>Il fait fonctionner nos serveurs.</dd>
        <dt>Ce qu’il reçoit</dt><dd>Ce que l’application envoie à notre serveur, au passage, et les journaux de notre serveur, qui comprennent des adresses IP.</dd>
        <dt>Combien de temps</dt><dd>Les journaux sont gardés aussi longtemps que le prévoit la politique de Railway.</dd>
      </dl>
    </section>
    <section class="service">
      <h3>Cloudflare</h3>
      <dl>
        <dt>À quoi il sert</dt><dd>Il stocke les enregistrements : les prières et les réponses vocales enregistrées pour vous, et la narration de chaque méditation.</dd>
        <dt>Ce qu’il reçoit</dt><dd>Les enregistrements, et rien d’autre à votre sujet.</dd>
        <dt>Combien de temps</dt><dd>Les prières et les réponses vocales sont supprimées 30 jours après leur envoi, sauf les prières que vous gardez dans l’application.</dd>
      </dl>
    </section>
    <section class="service">
      <h3>ElevenLabs</h3>
      <dl>
        <dt>À quoi il sert</dt><dd>Il retire le bruit de fond des prières et des réponses vocales que notre équipe enregistre pour vous, en écrit les mots et lit les méditations à voix haute.</dd>
        <dt>Ce qu’il reçoit</dt><dd>L’enregistrement d’une prière ou d’une réponse vocale, qui peut mentionner votre prénom et ce que vous nous avez écrit. Il ne reçoit jamais votre numéro de téléphone, votre courriel ni votre compte. ElevenLabs n’utilise pas nos enregistrements pour entraîner son IA.</dd>
        <dt>Combien de temps</dt><dd>Aussi longtemps que le prévoit la politique d’ElevenLabs.</dd>
      </dl>
    </section>
    <section class="service">
      <h3>Resend</h3>
      <dl>
        <dt>À quoi il sert</dt><dd>Il envoie nos courriels : les codes de connexion, les messages d’assistance et le message au pasteur d’une Église quand vous demandez qu’une Église vous contacte.</dd>
        <dt>Ce qu’il reçoit</dt><dd>Chaque courriel : l’adresse à laquelle il est envoyé et son contenu.</dd>
        <dt>Combien de temps</dt><dd>Aussi longtemps que le prévoit la politique de Resend.</dd>
      </dl>
    </section>
    <section class="service">
      <h3>Google Firebase</h3>
      <dl>
        <dt>À quoi il sert</dt><dd>Il envoie les notifications et reçoit les rapports de plantage et les statistiques d’utilisation.</dd>
        <dt>Ce qu’il reçoit</dt><dd>L’adresse de notification de votre téléphone, les notifications que nous vous envoyons, les rapports de plantage et les statistiques d’utilisation, comme décrit plus haut. Le titre d’un encouragement du jour peut contenir votre prénom. Firebase ne reçoit jamais le reste de votre nom, ce que vous avez écrit dans une demande, ni vos notes.</dd>
        <dt>Combien de temps</dt><dd>90 jours pour les rapports de plantage, et 2 mois pour les statistiques d’utilisation.</dd>
      </dl>
    </section>
    <section class="service">
      <h3>Vercel</h3>
      <dl>
        <dt>À quoi il sert</dt><dd>Il héberge ce site et le site d’administration de notre équipe.</dd>
        <dt>Ce qu’il reçoit</dt><dd>Les journaux habituels des visites de ce site, qui comprennent des adresses IP.</dd>
        <dt>Combien de temps</dt><dd>Aussi longtemps que le prévoit la politique de Vercel.</dd>
      </dl>
    </section>
    <section class="service">
      <h3>Connexion avec Apple et Google</h3>
      <dl>
        <dt>À quoi elle sert</dt><dd>Elle vous connecte, si vous choisissez de vous connecter avec eux.</dd>
        <dt>Ce qu’ils reçoivent</dt><dd>Ils apprennent que vous vous êtes connecté à Advent Hope, et nous transmettent votre nom et votre adresse courriel.</dd>
        <dt>Combien de temps</dt><dd>Aussi longtemps que le prévoient leurs propres politiques.</dd>
      </dl>
    </section>
  </div>

  <p>
    Le texte biblique vient d’API.Bible et de bible.helloao.org. C’est notre serveur qui leur demande les
    passages : ils ne reçoivent donc jamais rien à votre sujet.
  </p>
  <p>
    Certains de ces services sont aux États-Unis : vos renseignements peuvent donc y être conservés ou
    traités. Pendant ce temps, les tribunaux et les organismes gouvernementaux américains peuvent, en
    vertu des lois américaines, obliger ces services à les leur remettre.
  </p>

  <h2>Combien de temps nous les gardons</h2>
  <p>
    Nous gardons vos renseignements jusqu’à ce que vous supprimiez votre compte. Seule exception : les
    enregistrements sont supprimés 30 jours après leur envoi, sauf si vous les gardez. Les statistiques
    d’utilisation ne sont pas gardées avec votre compte (voir plus haut).
  </p>
  <p>
    Si un membre de notre équipe supprime quelque chose, par exemple une demande envoyée par erreur, cela
    reste 30 jours dans une corbeille d’où nos administrateurs peuvent le restaurer, puis c’est supprimé
    définitivement. Quand vous supprimez vous-même votre compte, il est supprimé tout de suite.
  </p>

  <h2>La sécurité de vos renseignements</h2>
  <p>
    Tout ce qui circule entre l’application et nos serveurs est chiffré, et notre base de données et les
    enregistrements sont chiffrés là où ils sont stockés. Seuls les membres de l’équipe approuvés et
    vérifiés peuvent se connecter à notre site d’administration, avec un mot de passe et un code reçu sur
    leur téléphone, et ils sont déconnectés après 30 minutes d’inactivité. Chacun ne voit que ce dont son
    travail a besoin : votre numéro de téléphone et votre courriel ne sont montrés qu’à la personne qui
    vous répond et à nos administrateurs.
  </p>
  <p>
    Aucun système n’est parfaitement sûr. Si un incident mettait un jour vos renseignements en danger,
    nous vous en informerions, ainsi que le commissaire à la protection de la vie privée, comme la loi
    l’exige.
  </p>

  <h2>Les enfants</h2>
  <p>
    Advent Hope s’adresse aux personnes de 14 ans et plus. Si vous êtes plus jeune, demandez à un parent
    ou à un tuteur avant d’envoyer une demande ou de vous connecter. Si vous pensez qu’un enfant nous a
    transmis des renseignements sans cette permission, écrivez-nous et nous les supprimerons.
  </p>

  <h2>Supprimer vos renseignements</h2>
  <p>
    Dans l’application, allez dans <strong>Moi</strong>, puis <strong>Paramètres</strong>, puis
    <strong>Supprimer mon compte</strong>. Cela supprime votre compte, vos demandes, vos études
    bibliques, les prières enregistrées pour vous, toute demande de contact d’une Église, ainsi que les surlignages et les notes
    gardés avec votre compte. C’est définitif. Ce qui est enregistré sur votre téléphone reste jusqu’à ce
    que vous supprimiez l’application. Vous pouvez aussi
    <NuxtLink :to="localePath('/delete-account')">nous demander de supprimer votre compte</NuxtLink>.
  </p>

  <h2>Vos choix</h2>
  <p>
    Vous pouvez nous demander ce que nous conservons à votre sujet, et nous demander de le corriger ou de
    le supprimer, en écrivant à <LegalContact />. Nous vous répondrons dans les 30 jours. Vous pouvez
    retirer votre consentement en tout temps en supprimant votre compte ou en nous écrivant. Vous pouvez
    désactiver la localisation et les notifications en tout temps dans les réglages de votre téléphone,
    et les statistiques d’utilisation dans les Paramètres de l’application.
  </p>
  <p>
    Si vous n’êtes pas satisfait de la façon dont nous avons traité vos renseignements, vous pouvez porter
    plainte auprès du
    <a href="https://www.priv.gc.ca/fr" target="_blank" rel="noopener">Commissariat à la protection de la vie privée du Canada</a>
    ou, au Québec, de la
    <a href="https://www.cai.gouv.qc.ca" target="_blank" rel="noopener">Commission d’accès à l’information</a>.
  </p>

  <h2>Changements</h2>
  <p>Si nous modifions cette politique, nous mettrons à jour cette page et la date en haut.</p>

  <h2>Nous joindre</h2>
  <p>
    Écrivez à <LegalContact /> pour toute question sur votre vie privée.<br>
    Advent Hope, un ministère indépendant dirigé par Xandr Studios, Canada.
  </p>
</template>
