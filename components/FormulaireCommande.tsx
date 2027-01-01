"use client";

import { type FormEvent, useState } from "react";
import { Card, Button, Input, Select, Label, ListBox } from "@heroui/react";
import { PackageCheck } from "lucide-react";

export interface InfosCommande {
  nom: string;
  adresse: string;
  telephone: string;
  paiement: "Paiement à la livraison" | "Carte bancaire";
}

interface FormulaireCommandeProps {
  onConfirmerCommande: (infos: InfosCommande) => void;
}

export function FormulaireCommande({onConfirmerCommande}: FormulaireCommandeProps) {
  const [commande, setCommande] = useState<InfosCommande>({
    nom: "",
    adresse: "",
    telephone: "",
    paiement: "Paiement à la livraison",
  });
  const [erreur, setErreur] = useState<string>("");

  const modifierChamp = <K extends keyof InfosCommande>(
    champ: K,
    valeur: InfosCommande[K]
  ) => {
    setCommande((prev) => ({ ...prev, [champ]: valeur }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !commande.nom.trim() ||
      !commande.adresse.trim() ||
      !commande.telephone.trim()
    ) {
      setErreur("Veuillez remplir le nom, l'adresse et le téléphone.");
      return;
    }

    setErreur("");
    onConfirmerCommande({
      ...commande,
      nom: commande.nom.trim(),
      adresse: commande.adresse.trim(),
      telephone: commande.telephone.trim(),
    });

    setCommande({
      nom: "",
      adresse: "",
      telephone: "",
      paiement: "Paiement à la livraison",
    });
  };

  return (
    <Card className="max-w-xl mx-auto p-5 mt-6 border border-zinc-800">
      <Card.Content className="p-0">
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
          <Input type="text" value={commande.nom} onChange={(e) => modifierChamp("nom", e.target.value)} placeholder="Nom" required className="w-full text-sm border border-zinc-800 rounded-full" />
          <Input type="text" value={commande.adresse} onChange={(e) => modifierChamp("adresse", e.target.value)} placeholder="Adresse" required className="w-full text-sm border border-zinc-800 rounded-full" />
          <Input type="tel" value={commande.telephone} onChange={(e) => modifierChamp("telephone", e.target.value)} placeholder="Téléphone" required className="w-full text-sm border border-zinc-800 rounded-full" />
            <Select className="w-full mt-3" placeholder="Choisir un mode de paiement" selectedKey={commande.paiement} onSelectionChange={(key) => {
              	if (key) {
                	modifierChamp("paiement", String(key) as InfosCommande["paiement"]);
              	}
            	}}
          	>
            	<Label>Mode de paiement</Label>
            	<Select.Trigger className="w-full border border-zinc-800 rounded-full text-sm">
              	<Select.Value />
              	<Select.Indicator />
            	</Select.Trigger>
            	<Select.Popover>
              	<ListBox className="border border-zinc-800 rounded-3xl">
                	<ListBox.Item id="Paiement à la livraison" textValue="Paiement à la livraison">
                  	<span>Paiement à la livraison</span>
                  	<ListBox.ItemIndicator />
                	</ListBox.Item>
                	<ListBox.Item id="Carte bancaire" textValue="Carte bancaire">
                  	<span>Carte bancaire</span>
                  	<ListBox.ItemIndicator />
                	</ListBox.Item>
              	</ListBox>
            	</Select.Popover>
          	</Select>
          {erreur && (
            <p className="text-sm text-red-600 font-medium">{erreur}</p>
          )}
          <Button type="submit" size="lg" fullWidth className="flex items-center-safe justify-center gap-2">
            <PackageCheck className="size-4.5" />
            <span className="text-shadow-sm">Confirmer la commande</span>
          </Button>
        </form>
      </Card.Content>
    </Card>
  );
};