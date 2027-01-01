"use client";

import { type FormEvent, useState } from "react";
import { Card, Button, Input, TextArea, Description } from "@heroui/react";
import { CheckCircle2, SendHorizontal } from "lucide-react";

export function FormulaireContact() {
  const [nom, setNom] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [erreur, setErreur] = useState<string>("");
  const [envoye, setEnvoye] = useState<boolean>(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nomTrim = nom.trim();
    const emailTrim = email.trim();
    const messageTrim = message.trim();

    if (!nomTrim || !emailTrim || !messageTrim) {
      setErreur("Veuillez remplir tous les champs obligatoires.");
      setEnvoye(false);
      return;
    }

    if (!emailTrim.includes("@")) {
      setErreur("Veuillez saisir une adresse e-mail valide (avec @).");
      setEnvoye(false);
      return;
    }

    setErreur("");
    setEnvoye(true);
    setNom("");
    setEmail("");
    setMessage("");
  };

  return (
    <Card className="max-w-xl mx-auto p-5 border border-zinc-800">
      <Card.Content className="p-0">
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
          <Input type="text" value={nom} onChange={(e) => setNom(e.target.value)} placeholder="Nom" required className="w-full text-sm border border-zinc-800 rounded-full" />
          <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="E-mail" required className="w-full text-sm border border-zinc-800 rounded-full" />
          <div>
            <TextArea aria-describedby="textarea-controlled-description" onChange={(e) => setMessage(e.target.value)} aria-label="message" placeholder="Message.." value={message} className={"w-full text-sm p-2 border border-zinc-800"} />
            <Description id="textarea-controlled-description">Characters: {message.length} / 280</Description>
          </div>
          {erreur && (
            <p className="text-sm text-red-600 font-medium">{erreur}</p>
          )}
          <Button type="submit" fullWidth size="lg" className="flex items-center-safe justify-center gap-2">
            <SendHorizontal className="size-4.5" />
            <span className="text-shadow-sm">Envoyer</span>
          </Button>
          {envoye && (
            <p className="flex items-center justify-center gap-1.5 text-sm text-emerald-600 font-medium pt-1">
              <CheckCircle2 className="w-4 h-4" />
              <span>Merci, votre message est envoyé</span>
            </p>
          )}
        </form>
      </Card.Content>
    </Card>
  );
};