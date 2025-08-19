import { Message, Conversation, MessageRole } from '../types';

export function exportToMarkdown(messages: Message[], title: string) {
  let markdownContent = `# ${title}\n\n`;

  messages.forEach(message => {
    const prefix = message.role === 'user' ? '> **User**' : '### **NEXUS**';
    markdownContent += `${prefix}\n\n${message.text}\n\n`;
    if (message.imageUrl) {
        markdownContent += `![Generated Image](${message.imageUrl})\n\n`;
    }
    if (message.sources && message.sources.length > 0) {
        markdownContent += `**Sources:**\n`;
        message.sources.forEach(source => {
            markdownContent += `* [${source.title}](${source.uri})\n`;
        });
        markdownContent += `\n`;
    }
    markdownContent += '---\n\n';
  });

  const blob = new Blob([markdownContent], { type: 'text/markdown' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  
  const sanitizedTitle = title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
  a.download = `${sanitizedTitle}_${new Date().toISOString()}.md`;
  
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function downloadJson(data: any, filename: string) {
  const jsonString = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function exportConversationsToJson(conversations: Conversation[]) {
  const timestamp = new Date().toISOString().replace(/:/g, '-');
  downloadJson(conversations, `nexus_all_sessions_${timestamp}.json`);
}

export function exportSingleConversationToJson(conversation: Conversation) {
    const sanitizedTitle = conversation.title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    const timestamp = new Date().toISOString().replace(/:/g, '-');
    downloadJson(conversation, `nexus_session_${sanitizedTitle}_${timestamp}.json`);
}

export function importFromMarkdown(markdownContent: string, filename: string): Conversation {
  const lines = markdownContent.split('\n');
  let title = filename.replace(/\.md$|\.markdown$|\.txt$/, '');

  let contentStartIndex = 0;
  if (lines[0] && lines[0].startsWith('# ')) {
    title = lines[0].substring(2).trim();
    contentStartIndex = 1;
  }
  
  while(contentStartIndex < lines.length && lines[contentStartIndex].trim() === '') {
    contentStartIndex++;
  }

  const content = lines.slice(contentStartIndex).join('\n');
  const messageBlocks = content.split(/\n---\n\n?/);
  
  const messages: Message[] = [];
  
  for (const block of messageBlocks) {
    const trimmedBlock = block.trim();
    if (!trimmedBlock) continue;

    let role: MessageRole | null = null;
    let text = '';

    const userPrefix = '> **User**';
    const nexusPrefix = '### **NEXUS**';

    if (trimmedBlock.startsWith(userPrefix)) {
      role = MessageRole.USER;
      text = trimmedBlock.substring(userPrefix.length).trim();
    } else if (trimmedBlock.startsWith(nexusPrefix)) {
      role = MessageRole.MODEL;
      text = trimmedBlock.substring(nexusPrefix.length).trim();
    }
    
    if (role) {
      const textOnly = text.split('\n\n**Sources:**')[0].replace(/!\[.*\]\(.*\)\n\n?/, '').trim();
      messages.push({ role, text: textOnly });
    }
  }

  const now = Date.now();
  const newConversation: Conversation = {
    id: `conv-${now}`,
    title: title || 'Imported Conversation',
    messages,
    createdAt: now,
    lastModified: now,
  };

  return newConversation;
}