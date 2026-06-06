import { BlockNoteSchema, defaultBlockSpecs } from "@blocknote/core";

export const editorSchema = BlockNoteSchema.create({
  blockSpecs: {
    ...defaultBlockSpecs,

    image: {
      ...defaultBlockSpecs.image,

      propSchema: {
        preset: {
          default: "inline",
          values: ["inline", "cinematicHero", "fullBleed", "galleryGrid"],
        },

        priority: {
          default: false,
        },

        captionStyle: {
          default: "minimal",
          values: ["minimal", "editorial", "overlay"],
        },
      },
    },
  },
});
