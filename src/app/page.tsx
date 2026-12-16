import React from "react";
import { OpticalStageExperience } from "@/components/OpticalStageExperience";
import { ClientLogoWall } from "@/components/ClientLogoWall";
import { WorkShowcase } from "@/components/WorkShowcase";
import { ScrollStack } from "@/components/ui/ScrollStack";
import { ServicesIndex } from "@/components/ServicesIndex";
import { ProofAndStudios } from "@/components/ProofAndStudios";
import { ContactFormSection } from "@/components/ContactFormSection";

export default function HomePage() {
  return (
    <OpticalStageExperience>
      <ClientLogoWall />
      <WorkShowcase />
      <ScrollStack />
      <ServicesIndex />
      <ProofAndStudios showLoyaltyFinale={false} />
      <ContactFormSection />
    </OpticalStageExperience>
  );
}
