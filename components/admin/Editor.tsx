"use client";

import Image from "@tiptap/extension-image";
import StarterKit from "@tiptap/starter-kit";
import { EditorContent, useEditor, type Editor as TiptapEditor } from "@tiptap/react";
import { useCallback, useRef, useState } from "react";
import { useUploadThing } from "@/lib/uploadthing";
import {
  isSupportedPostImage,
  postImageAccept,
  postImageFormatError,
} from "@/lib/post-images";

type ToolbarButton = {
  label: string;
  title: string;
  isActive?: (editor: TiptapEditor) => boolean;
  run: (editor: TiptapEditor) => void;
};

const buttons: ToolbarButton[] = [
  {
    label: "H2",
    title: "Heading",
    isActive: (e) => e.isActive("heading", { level: 2 }),
    run: (e) => e.chain().focus().toggleHeading({ level: 2 }).run(),
  },
  {
    label: "H3",
    title: "Subheading",
    isActive: (e) => e.isActive("heading", { level: 3 }),
    run: (e) => e.chain().focus().toggleHeading({ level: 3 }).run(),
  },
  {
    label: "B",
    title: "Bold",
    isActive: (e) => e.isActive("bold"),
    run: (e) => e.chain().focus().toggleBold().run(),
  },
  {
    label: "I",
    title: "Italic",
    isActive: (e) => e.isActive("italic"),
    run: (e) => e.chain().focus().toggleItalic().run(),
  },
  {
    label: "“ ”",
    title: "Quote",
    isActive: (e) => e.isActive("blockquote"),
    run: (e) => e.chain().focus().toggleBlockquote().run(),
  },
  {
    label: "• List",
    title: "Bulleted list",
    isActive: (e) => e.isActive("bulletList"),
    run: (e) => e.chain().focus().toggleBulletList().run(),
  },
  {
    label: "1. List",
    title: "Numbered list",
    isActive: (e) => e.isActive("orderedList"),
    run: (e) => e.chain().focus().toggleOrderedList().run(),
  },
  {
    label: "Link",
    title: "Add or edit a link",
    isActive: (e) => e.isActive("link"),
    run: (e) => {
      const previous = e.getAttributes("link").href as string | undefined;
      const href = window.prompt("Link address", previous ?? "https://");

      if (href === null) return;
      if (href === "") {
        e.chain().focus().extendMarkRange("link").unsetLink().run();
        return;
      }

      e.chain().focus().extendMarkRange("link").setLink({ href }).run();
    },
  },
  {
    label: "―",
    title: "Divider",
    run: (e) => e.chain().focus().setHorizontalRule().run(),
  },
];

export function Editor({
  value,
  onChange,
}: {
  value: string;
  onChange: (html: string) => void;
}) {
  const fileInput = useRef<HTMLInputElement>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const editor = useEditor({
    // Rendered only on the client, so SSR and the first client paint agree.
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        link: { openOnClick: false },
      }),
      Image.configure({ HTMLAttributes: { class: "post-body-image" } }),
    ],
    content: value,
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
    editorProps: {
      attributes: { class: "editor-surface", spellcheck: "true" },
    },
  });

  const { startUpload, isUploading } = useUploadThing("postImage", {
    onClientUploadComplete: (files) => {
      const url = files?.[0]?.serverData.url;
      if (url) editor?.chain().focus().setImage({ src: url }).run();
    },
    onUploadError: (error) => setUploadError(error.message),
  });

  const pickImage = useCallback(() => {
    setUploadError(null);
    fileInput.current?.click();
  }, []);

  if (!editor) {
    return <div className="editor-shell editor-loading">Loading editor…</div>;
  }

  return (
    <div className="editor-shell">
      <div className="editor-toolbar">
        {buttons.map((button) => (
          <button
            key={button.label}
            type="button"
            title={button.title}
            aria-pressed={button.isActive?.(editor) ?? false}
            className={button.isActive?.(editor) ? "is-active" : undefined}
            // Keep the caret where it is — without this the button takes focus
            // on mousedown and ProseMirror loses the current selection.
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => button.run(editor)}
          >
            {button.label}
          </button>
        ))}
        <button
          type="button"
          onMouseDown={(event) => event.preventDefault()}
          onClick={pickImage}
          disabled={isUploading}
        >
          {isUploading ? "Uploading…" : "Image"}
        </button>
      </div>

      <EditorContent editor={editor} />

      <input
        ref={fileInput}
        type="file"
        accept={postImageAccept}
        hidden
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = "";
          if (!file) return;
          setUploadError(null);
          if (!isSupportedPostImage(file)) {
            setUploadError(postImageFormatError);
            return;
          }
          void startUpload([file]);
        }}
      />

      {uploadError && (
        <p className="admin-error" role="alert">{uploadError}</p>
      )}
    </div>
  );
}
