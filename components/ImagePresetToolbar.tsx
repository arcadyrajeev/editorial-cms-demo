"use client";

import { Menu, ActionIcon, Tooltip } from "@mantine/core";

import { useBlockNoteEditor } from "@blocknote/react";

import { RiLayoutGridFill } from "react-icons/ri";

const presets = [
  {
    label: "Inline",
    value: "inline",
  },

  {
    label: "Cinematic Hero",
    value: "cinematicHero",
  },

  {
    label: "Full Bleed",
    value: "fullBleed",
  },

  {
    label: "Gallery Grid",
    value: "galleryGrid",
  },
] as const;

export default function ImagePresetToolbar() {
  const editor = useBlockNoteEditor();

  return (
    <Menu
      shadow="none"
      width={240}
      position="bottom-start"
      withinPortal
      zIndex={9999}
      styles={{
        dropdown: {
          backgroundColor: "#ffffff",
          border: "1px solid #e7e5e4",
          borderRadius: "14px",
          padding: "10px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
        },

        item: {
          borderRadius: "10px",
          fontSize: "14px",
          fontWeight: 500,
          color: "#1c1917",
          transition: "all 120ms ease",

          "&:hover": {
            backgroundColor: "#f5f5f4",
          },
        },

        itemLabel: {
          width: "100%",
        },

        label: {
          fontSize: "11px",
          fontWeight: 600,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "#a8a29e",
          marginBottom: "8px",
          paddingLeft: "6px",
        },
      }}
    >
      <Menu.Target>
        <Tooltip
          label="Presets"
          position="top"
          withArrow
          styles={{
            tooltip: {
              padding: "4px 10px",
              backgroundColor: "#f3f3f3",
              color: "#6f6f6f",
              fontSize: "14px",
              borderRadius: "5px",
              fontWeight: 500,
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
            },
          }}
        >
          <ActionIcon
            variant="subtle"
            color="gray"
            radius="md"
            className="border border-stone-200 bg-white hover:bg-stone-100"
          >
            <RiLayoutGridFill size={16} />
          </ActionIcon>
        </Tooltip>
      </Menu.Target>

      <Menu.Dropdown>
        <Menu.Label>Image Presets</Menu.Label>

        {presets.map((preset) => (
          <Menu.Item
            key={preset.value}
            onClick={() => {
              const currentBlock = editor.getTextCursorPosition().block;

              if (!currentBlock || currentBlock.type !== "image") {
                return;
              }

              const existingCaption = currentBlock.props.caption || "";

              let existingData: {
                preset?: string;

                caption?: string;
              } = {};

              try {
                existingData = JSON.parse(existingCaption);
              } catch {
                existingData = {
                  caption: existingCaption,
                };
              }

              editor.updateBlock(currentBlock, {
                props: {
                  ...currentBlock.props,

                  caption: JSON.stringify({
                    ...existingData,

                    preset: preset.value,
                  }),
                },
              });

              console.log("UPDATED BLOCK:", editor.document);
            }}
          >
            <div className="flex flex-col rounded-md p-2">
              <span className="text-sm font-medium text-stone-900">
                {preset.label}
              </span>

              <span className="text-xs text-stone-500">
                Apply {preset.label.toLowerCase()} layout
              </span>
            </div>
          </Menu.Item>
        ))}
      </Menu.Dropdown>
    </Menu>
  );
}
