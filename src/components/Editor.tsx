import { AlignCenterOutlined, AlignLeftOutlined, AlignRightOutlined, BoldOutlined, ItalicOutlined, LinkOutlined, OrderedListOutlined, PictureOutlined, RedoOutlined, UnderlineOutlined, UndoOutlined, UnorderedListOutlined } from "@ant-design/icons";
import { useEditor, EditorContent, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import BulletList from "@tiptap/extension-bullet-list";
import OrderedList from "@tiptap/extension-ordered-list";
import ListItem from "@tiptap/extension-list-item";
import Image from "@tiptap/extension-image";
import TextAlign from "@tiptap/extension-text-align"
import { useEffect, useRef } from "react";
import type { Level } from "@tiptap/extension-heading";
export default function EditorField({ value, onChange }: any) {
    const editor = useEditor({
        extensions: [Image,
            TextAlign.configure({
                types: ["heading", "paragraph"],
            }),
            StarterKit.configure({
                heading: {
                    levels: [1, 2, 3],
                },
            }),
        ],
        content: value || "",
        onUpdate({ editor }) {
            onChange(editor.getHTML());
        },
    });

    const editorState = useEditorState({
        editor,
        selector: ({ editor }) => ({
            isBold: editor.isActive("bold"),
            isH1: editor.isActive("heading", { level: 1 }),
            isH2: editor.isActive("heading", { level: 2 }),
            isH3: editor.isActive("heading", { level: 3 }),
            isCenter: editor.isActive({ textAlign: "center" }),
        }),
    })

    useEffect(() => {
        if (!editor) return

        if (value !== editor.getHTML()) {
            editor.commands.setContent(value || "")
        }
    }, [value, editor])
    const fileInputRef = useRef<HTMLInputElement>(null)

    const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0]
        if (!file) return

        const reader = new FileReader()

        reader.onload = () => {
            editor
                ?.chain()
                .focus()
                .setImage({
                    src: reader.result as string
                })
                .run()
        }

        reader.readAsDataURL(file)
    }
    return (
        <div style={{ border: "1px solid #ddd", borderRadius: 6 }}>
            <div className="editor-toolbar" style={{ borderBottom: "1px solid #eee", padding: 8 }}>

                <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    style={{ display: "none" }}
                    onChange={handleImageUpload}
                />

                <select
                    value={
                        editor?.isActive("heading", { level: 1 }) ? "1" :
                            editor?.isActive("heading", { level: 2 }) ? "2" :
                                editor?.isActive("heading", { level: 3 }) ? "3" :
                                    "0"
                    }
                    onChange={(e) => {

                        const level = Number(e.target.value)

                        if (level === 0) {
                            editor.chain().focus().setParagraph().run()
                        } else {
                            editor.chain().focus().toggleHeading({
                                level: level as 1 | 2 | 3
                            }).run()
                        }

                    }}
                >

                    <option value="0">Paragraph</option>
                    <option value="1">Heading 1</option>
                    <option value="2">Heading 2</option>
                    <option value="3">Heading 3</option>

                </select>
                <button className={editorState?.isBold ? 'active' : ''} type="button" onClick={() => editor.chain().focus().toggleBold().run()}>
                    <BoldOutlined />
                </button>

                <button className={editor?.isActive("italic") ? 'active' : ''} type="button" onClick={() => editor.chain().focus().toggleItalic().run()}>
                    <ItalicOutlined />
                </button>

                <button
                    type="button"
                    className={editor.isActive("underline") ? "active" : ""}
                    onClick={() => editor.chain().focus().toggleUnderline().run()}
                >
                    <UnderlineOutlined />
                </button>

                <button type="button"
                    className={editor.isActive("bulletList") ? 'active' : ''}
                    onClick={() => editor.chain().focus().toggleBulletList().run()}
                >
                    <UnorderedListOutlined />
                </button>

                <button type="button"
                    className={editor.isActive("orderedList") ? 'active' : ''}
                    onClick={() => editor.chain().focus().toggleOrderedList().run()}
                >
                    <OrderedListOutlined />
                </button>

                <button
                    type="button"
                    onClick={() => {
                        const url = prompt("Enter URL");
                        if (url) editor.chain().focus().setLink({ href: url }).run();
                    }}
                >
                    <LinkOutlined />
                </button>

                <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                >
                    <PictureOutlined />
                </button>

                <button
                    type="button"
                    onClick={() => editor.chain().focus().undo().run()}
                >
                    <UndoOutlined />
                </button>

                <button
                    type="button"
                    onClick={() => editor.chain().focus().redo().run()}
                >
                    <RedoOutlined />
                </button>

                <button
                    type="button"
                    className={editor?.isActive({ textAlign: "left" }) ? "active" : ""}
                    onClick={() => editor.chain().focus().setTextAlign("left").run()}
                >
                    <AlignLeftOutlined />
                </button>

                <button
                    type="button"
                    className={editor?.isActive({ textAlign: "center" }) ? "active" : ""}
                    onClick={() => editor.chain().focus().setTextAlign("center").run()}
                >
                    <AlignCenterOutlined />
                </button>

                <button
                    type="button"
                    className={editor?.isActive({ textAlign: "right" }) ? "active" : ""}
                    onClick={() => editor.chain().focus().setTextAlign("right").run()}
                >
                    <AlignRightOutlined />
                </button>
            </div>

            <EditorContent className="tiptap-editor" editor={editor} style={{ padding: 12, minHeight: 150 }} />
        </div>
    );
}