import type { Metadata } from 'next';
import LegalPage, { LegalSection } from '../components/LegalPage';

export const metadata: Metadata = {
  title: 'Mentions légales - Prouv',
  description: 'Mentions légales du site prouv.fr',
};

export default function MentionsLegales() {
  return (
    <LegalPage eyebrow="Informations légales" title="Mentions légales">
      <LegalSection title="Éditeur du site">
        <p>
          Le site prouv.fr est édité par <strong>PROUV</strong>, société par actions simplifiée unipersonnelle (SASU) au capital social de 1 000 €.
        </p>
        <p>
          Siège social : 11 Boulevard de la Grande Thumine, 13090 Aix-en-Provence.<br />
          Courriel : <a href="mailto:contact@prouv.fr" className="text-[#263c55] underline underline-offset-4 hover:text-[#2a7de1]">contact@prouv.fr</a><br />
          SIRET : [à compléter]<br />
          RCS : [à compléter]<br />
          N° de TVA intracommunautaire : [à compléter]
        </p>
        <p>Directrice de la publication : [à compléter]</p>
      </LegalSection>

      <LegalSection title="Hébergement">
        <p>
          Le site est hébergé par : [nom, adresse et coordonnées de l&apos;hébergeur à compléter].
        </p>
      </LegalSection>

      <LegalSection title="Propriété intellectuelle">
        <p>
          L&apos;ensemble des contenus présents sur ce site (textes, logos, images, mise en page) est la propriété de PROUV ou de ses partenaires et est protégé par le droit de la propriété intellectuelle. Toute reproduction, représentation ou diffusion, totale ou partielle, sans autorisation écrite préalable de PROUV est interdite.
        </p>
      </LegalSection>

      <LegalSection title="Responsabilité">
        <p>
          PROUV s&apos;efforce de fournir des informations exactes et à jour, mais ne peut garantir l&apos;exhaustivité ou l&apos;absence d&apos;erreur des contenus publiés. PROUV ne saurait être tenue responsable des dommages directs ou indirects résultant de l&apos;accès au site ou de l&apos;utilisation des informations qu&apos;il contient. Les liens hypertextes éventuels vers des sites tiers n&apos;engagent pas la responsabilité de PROUV quant à leur contenu.
        </p>
      </LegalSection>

      <LegalSection title="Données personnelles">
        <p>
          Les informations saisies dans le formulaire de contact (entreprise, nom et prénom, adresse mail, message) sont utilisées uniquement pour répondre à votre demande. Elles ne sont ni cédées ni vendues à des tiers et sont conservées le temps nécessaire au traitement de votre demande.
        </p>
        <p>
          Conformément au Règlement général sur la protection des données (RGPD) et à la loi « Informatique et Libertés », vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, d&apos;opposition et de limitation du traitement de vos données. Pour l&apos;exercer, écrivez à <a href="mailto:contact@prouv.fr" className="text-[#263c55] underline underline-offset-4 hover:text-[#2a7de1]">contact@prouv.fr</a>. Vous pouvez également introduire une réclamation auprès de la CNIL (www.cnil.fr).
        </p>
      </LegalSection>

      <LegalSection title="Cookies">
        <p>
          Ce site n&apos;utilise pas de cookies de suivi ou de publicité.
        </p>
      </LegalSection>

      <LegalSection title="Droit applicable">
        <p>
          Les présentes mentions légales sont soumises au droit français. En cas de litige, les tribunaux compétents seront ceux du ressort du siège social de PROUV.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
