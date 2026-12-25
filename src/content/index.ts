import { en } from "./en";
import { ptBR } from "./pt-BR";

export type { Content } from "./types";

export function getContent(locale?: string) {
  return locale === "pt-BR" ? ptBR : en;
}
