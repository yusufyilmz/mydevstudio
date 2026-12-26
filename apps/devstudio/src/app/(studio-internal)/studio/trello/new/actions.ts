"use server";

import { revalidatePath } from "next/cache";

import { requirePortfolioAdmin } from "@internal/lib/services/managed-portfolios";
import {
  type BoardCreationState,
  parseBoardCreation,
  trelloBoardHref,
} from "@internal/trello/board-creation";
import { TrelloService } from "@internal/trello/service";

import { trelloConfig } from "@/lib/boards/get-config";

export async function createTrelloBoard(
  _previous: BoardCreationState,
  form: FormData,
): Promise<BoardCreationState> {
  const admin = await requirePortfolioAdmin().catch(() => null);
  if (!admin) return { message: "Administrator access is required.", status: "error" };

  const config = trelloConfig();
  if (!config) return { message: "Trello is not connected.", status: "error" };

  const parsed = parseBoardCreation(form);
  if ("fields" in parsed) {
    return { fields: parsed.fields, message: "Check the highlighted fields.", status: "error" };
  }

  const { data, success } = await new TrelloService(config).boardService.createBoard({
    ...parsed.options,
    idOrganization: config.workspaceId,
  });
  if (!success || !data) {
    return {
      message: "Trello did not confirm creation. Check the board list before trying again.",
      status: "error",
    };
  }

  revalidatePath("/studio/trello");
  return {
    href: trelloBoardHref(data),
    name: parsed.options.name,
    status: "created",
    workspaceHref: `/studio/trello/boards/${encodeURIComponent(data.id)}`,
  };
}
