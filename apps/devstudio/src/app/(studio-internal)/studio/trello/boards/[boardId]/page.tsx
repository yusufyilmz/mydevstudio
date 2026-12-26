import { notFound } from "next/navigation";

import { TrelloBoardWorkspace } from "@internal/trello/pages";
import { Button } from "@mystudio/ui/button";
import { StudioPage } from "@mystudio/ui/studio";
import { Toast } from "@mystudio/ui/toast";

import { openBoard } from "@/lib/boards/get-board-access";

import { readComments, updateBoard } from "./actions";

export const metadata = { title: "Trello board" };

export default async function TrelloWorkspacePage({
  params,
}: {
  params: Promise<{ boardId: string }>;
}) {
  const { boardId } = await params;
  const access = await openBoard(boardId);
  if (!access) notFound();
  const [lists, cards] = access.ok
    ? await Promise.all([
        access.service.getListsOnBoard(boardId),
        access.service.getCardsOnBoard(boardId),
      ])
    : [];

  return (
    <StudioPage back={{ href: "/studio/trello", label: "← All boards" }} width="2xl">
      {access.ok &&
      lists?.success &&
      Array.isArray(lists.data) &&
      cards?.success &&
      Array.isArray(cards.data) ? (
        <TrelloBoardWorkspace
          action={updateBoard.bind(null, boardId)}
          board={access.board}
          cards={cards.data.filter(({ closed }) => !closed)}
          lists={lists.data.filter(({ closed }) => !closed)}
          readComments={readComments.bind(null, boardId)}
        />
      ) : (
        <Toast
          description={
            <>
              Check the connection and reload the board.
              <span className="mt-xs block">
                <Button href={`/studio/trello/boards/${boardId}`} variant="subtle">
                  Try again
                </Button>
              </span>
            </>
          }
          title="Could not load this board"
          type="danger"
        />
      )}
    </StudioPage>
  );
}
