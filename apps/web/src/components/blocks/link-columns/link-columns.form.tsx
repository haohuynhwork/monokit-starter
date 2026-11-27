import {
  type BlockFormProps,
  blockFields,
  type CtaLink,
  type Item,
  LinkFields,
  Repeater,
} from "../form-kit";

export function LinkColumnsForm(props: BlockFormProps) {
  const { set, list, itemField } = blockFields(props);
  const { block } = props;
  return (
    <Repeater
      items={list("columns")}
      onChange={(columns) =>
        set({
          columns,
        })
      }
      max={6}
      addLabel="Add column"
      newItem={() => ({
        title: "",
        links: [
          {
            label: "",
            href: "",
          },
        ],
      })}
      render={(col, setCol, i) => (
        <div className="flex flex-col gap-2">
          {itemField(col, setCol, "title", "Column title")}
          <Repeater
            items={(col.links as Item[]) ?? []}
            onChange={(links) =>
              setCol({
                links,
              })
            }
            max={12}
            addLabel="Add link"
            newItem={() => ({
              label: "",
              href: "",
            })}
            render={(l, setL, j) => (
              <LinkFields
                id={`${block.id}-col-${i}-${j}`}
                label="Link"
                value={l as CtaLink}
                onChange={(v) =>
                  setL(
                    v ?? {
                      label: "",
                      href: "",
                    },
                  )
                }
              />
            )}
          />
        </div>
      )}
    />
  );
}
