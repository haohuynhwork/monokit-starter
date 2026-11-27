import {
  type BlockFormProps,
  blockFields,
  type CtaLink,
  ImagePick,
  LinkFields,
  Repeater,
} from "../form-kit";

export function ImageTilesForm(props: BlockFormProps) {
  const { set, list, itemField, heading } = blockFields(props);
  const { block, pickImage } = props;
  return (
    <div className="flex flex-col gap-3">
      {heading(false)}
      <Repeater
        items={list("tiles")}
        onChange={(tiles) =>
          set({
            tiles,
          })
        }
        max={6}
        addLabel="Add tile"
        newItem={() => ({
          imageKey: "",
          title: "",
        })}
        render={(tile, setTile, i) => (
          <div className="grid gap-2 sm:grid-cols-[7rem_1fr]">
            <ImagePick
              value={String(tile.imageKey ?? "")}
              onPick={async () => {
                const key = await pickImage();
                if (key) {
                  setTile({
                    imageKey: key,
                  });
                }
              }}
            />
            <div className="flex flex-col gap-2">
              <div className="grid gap-2 sm:grid-cols-2">
                {itemField(tile, setTile, "eyebrow", "Small label")}
                {itemField(tile, setTile, "title", "Title")}
              </div>
              <LinkFields
                id={`${block.id}-tile-${i}`}
                label="Link"
                value={tile.link as CtaLink | undefined}
                onChange={(link) =>
                  setTile({
                    link,
                  })
                }
              />
            </div>
          </div>
        )}
      />
    </div>
  );
}
