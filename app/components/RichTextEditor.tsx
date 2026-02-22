"use client";

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import Bold from '@tiptap/extension-bold';
import Italic from '@tiptap/extension-italic';
import Underline from '@tiptap/extension-underline';
import Heading from '@tiptap/extension-heading';
import BulletList from '@tiptap/extension-bullet-list';
import OrderedList from '@tiptap/extension-ordered-list';
import Blockquote from '@tiptap/extension-blockquote';
import Code from '@tiptap/extension-code-block';
import Link from '@tiptap/extension-link';
import {
  Bold as BoldIcon,
  Italic as ItalicIcon,
  Underline as UnderlineIcon,
  Heading1,
  Heading2,
  List,
  ListOrdered,
  Quote,
  Code as CodeIcon,
  Link as LinkIcon,
  Minus,
} from 'lucide-react';
import { cn } from '../lib/utils';

interface RichTextEditorProps {
  content: string;
  onChange: (content: string) => void;
  placeholder?: string;
  className?: string;
}

export function RichTextEditor({
  content,
  onChange,
  placeholder = 'Start writing...',
  className,
}: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2],
        },
      }),
      Placeholder.configure({
        placeholder,
      }),
      Bold,
      Italic,
      Underline,
      Heading.configure({
        levels: [1, 2],
      }),
      BulletList,
      OrderedList,
      Blockquote,
      Code,
      Link,
    ],
    content,
    editorProps: {
      attributes: {
        class: cn(
          'prose prose-sm sm:prose-base max-w-none',
          'focus:outline-none min-h-[200px] p-4',
          'prose-gray dark:prose-invert',
          'bg-gray-50 dark:bg-gray-900',
          'rounded-lg border border-gray-200 dark:border-gray-800',
          className
        ),
      },
    },
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  if (!editor) {
    return null;
  }

  return (
    <div className="border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-wrap gap-1 p-2 bg-gray-100 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-800">
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={cn(
            'p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors',
            editor.isActive('bold') && 'bg-gray-300 dark:bg-gray-600'
          )}
          title="Bold (Cmd+B)"
        >
          <BoldIcon className="h-4 w-4" />
        </button>

        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={cn(
            'p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors',
            editor.isActive('italic') && 'bg-gray-300 dark:bg-gray-600'
          )}
          title="Italic (Cmd+I)"
        >
          <ItalicIcon className="h-4 w-4" />
        </button>

        <button
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className={cn(
            'p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors',
            editor.isActive('strike') && 'bg-gray-300 dark:bg-gray-600'
          )}
          title="Strikethrough (Cmd+Shift+X)"
        >
          <UnderlineIcon className="h-4 w-4" />
        </button>

        <div className="w-px h-6 bg-gray-300 dark:bg-gray-600 mx-1" />

        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          className={cn(
            'p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors',
            editor.isActive('heading', { level: 1 }) && 'bg-gray-300 dark:bg-gray-600'
          )}
          title="Heading 1"
        >
          <Heading1 className="h-4 w-4" />
        </button>

        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={cn(
            'p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors',
            editor.isActive('heading', { level: 2 }) && 'bg-gray-300 dark:bg-gray-600'
          )}
          title="Heading 2"
        >
          <Heading2 className="h-4 w-4" />
        </button>

        <div className="w-px h-6 bg-gray-300 dark:bg-gray-600 mx-1" />

        <button
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={cn(
            'p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors',
            editor.isActive('bulletList') && 'bg-gray-300 dark:bg-gray-600'
          )}
          title="Bullet List"
        >
          <List className="h-4 w-4" />
        </button>

        <button
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={cn(
            'p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors',
            editor.isActive('orderedList') && 'bg-gray-300 dark:bg-gray-600'
          )}
          title="Ordered List"
        >
          <ListOrdered className="h-4 w-4" />
        </button>

        <button
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={cn(
            'p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors',
            editor.isActive('blockquote') && 'bg-gray-300 dark:bg-gray-600'
          )}
          title="Blockquote"
        >
          <Quote className="h-4 w-4" />
        </button>

        <button
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          className={cn(
            'p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors',
            editor.isActive('codeBlock') && 'bg-gray-300 dark:bg-gray-600'
          )}
          title="Code Block"
        >
          <CodeIcon className="h-4 w-4" />
        </button>

        <div className="w-px h-6 bg-gray-300 dark:bg-gray-600 mx-1" />

        <button
          onClick={() => {
            const url = window.prompt('Enter URL:');
            if (url) {
              editor.chain().focus().setLink({ href: url }).run();
            }
          }}
          className={cn(
            'p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors',
            editor.isActive('link') && 'bg-gray-300 dark:bg-gray-600'
          )}
          title="Insert Link"
        >
          <LinkIcon className="h-4 w-4" />
        </button>

        <div className="flex-1" />

        <button
          onClick={() => editor.chain().focus().unsetAllMarks().run()}
          className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          title="Clear Formatting"
        >
          <Minus className="h-4 w-4" />
        </button>
      </div>

      {/* Editor */}
      <EditorContent editor={editor} />
    </div>
  );
}
