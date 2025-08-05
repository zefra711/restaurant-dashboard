import React from 'react';
import { VapiWidget } from '@vapi-ai/client-sdk-react';

interface AssistantType {
  assistantType: 'voice' | 'chat';
}

const RomanianAssist = ({ assistantType }: AssistantType) => {
  return (
    <VapiWidget
      assistantId="9f75f5b7-3fff-4e35-90b9-8e0e8e810921"
      publicKey="5567de61-0458-4a2c-a522-40c9f609b897"
      mode={assistantType}
      position="bottom-right"
      theme="light"
      accentColor="#3B82F6"
      title="Order Assistant"
      chatPlaceholder="Order for me..."
      voiceShowTranscript={true}
    />
  );
};

export default RomanianAssist;
