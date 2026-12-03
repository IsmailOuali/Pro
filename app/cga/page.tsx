import type { Metadata } from 'next';
import LegalPage, { LegalSection } from '../components/LegalPage';

export const metadata: Metadata = {
  title: "Conditions générales d'achat - Prouv",
  description: "Conditions générales d'achat (CGA) de PROUV",
};

export default function CGA() {
  return (
    <LegalPage eyebrow="Informations légales" title="Conditions générales d'achat">
      <LegalSection title="1. Objet et champ d'application">
        <p>
          Les présentes conditions générales d&apos;achat (CGA) régissent les commandes de biens et de prestations passées par <strong>PROUV</strong> (SASU, 11 Boulevard de la Grande Thumine, 13090 Aix-en-Provence) auprès de ses fournisseurs et sous-traitants. Elles prévalent sur les conditions générales de vente du fournisseur, sauf dérogation écrite et expresse de PROUV.
        </p>
      </LegalSection>

      <LegalSection title="2. Commande">
        <p>
          Toute commande fait l&apos;objet d&apos;un bon de commande écrit émis par PROUV. Elle n&apos;est valable qu&apos;après acceptation écrite du fournisseur ou début d&apos;exécution de la prestation. Toute modification de la commande doit être validée par écrit par PROUV.
        </p>
      </LegalSection>

      <LegalSection title="3. Prix et facturation">
        <p>
          Les prix sont ceux figurant sur le bon de commande, fermes et non révisables sauf accord écrit. Les factures sont émises à l&apos;issue de la livraison ou de la prestation, mentionnent le numéro de commande et sont payables à 30 jours à compter de leur date de réception, sauf stipulation contraire.
        </p>
      </LegalSection>

      <LegalSection title="4. Délais et livraison">
        <p>
          Les délais indiqués sur la commande sont impératifs. Tout retard prévisible doit être signalé sans délai à PROUV. En cas de retard non justifié, PROUV se réserve le droit d&apos;annuler la commande et de demander réparation du préjudice subi.
        </p>
      </LegalSection>

      <LegalSection title="5. Qualité et conformité">
        <p>
          Le fournisseur s&apos;engage à exécuter sa prestation conformément à la commande et aux référentiels réglementaires, normatifs ou contractuels applicables, et à tenir à disposition de PROUV les enregistrements démontrant cette conformité. PROUV peut vérifier cette conformité, y compris par un audit chez le fournisseur, après information préalable.
        </p>
      </LegalSection>

      <LegalSection title="6. Confidentialité">
        <p>
          Le fournisseur s&apos;engage à garder confidentielles toutes les informations techniques, commerciales ou relatives aux clients de PROUV auxquelles il aurait accès, et à ne les utiliser que pour l&apos;exécution de la commande. Cette obligation demeure après la fin de la relation contractuelle.
        </p>
      </LegalSection>

      <LegalSection title="7. Responsabilité et assurance">
        <p>
          Le fournisseur est responsable des dommages causés à PROUV ou à des tiers dans le cadre de l&apos;exécution de la commande. Il déclare être titulaire d&apos;une assurance responsabilité civile professionnelle en cours de validité et en fournit l&apos;attestation sur demande.
        </p>
      </LegalSection>

      <LegalSection title="8. Résiliation">
        <p>
          PROUV peut résilier la commande de plein droit, par écrit, en cas de manquement du fournisseur à l&apos;une de ses obligations non corrigé dans un délai de 15 jours après mise en demeure restée sans effet.
        </p>
      </LegalSection>

      <LegalSection title="9. Droit applicable et litiges">
        <p>
          Les présentes CGA sont soumises au droit français. À défaut d&apos;accord amiable, tout litige relève de la compétence exclusive des tribunaux du ressort du siège social de PROUV.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
