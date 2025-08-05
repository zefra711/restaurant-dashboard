import React from 'react';
import { VapiWidget } from '@vapi-ai/client-sdk-react';

interface AssistantType {
  assistantType: 'voice' | 'chat';
}

const EnglishAssist = ({ assistantType }: AssistantType) => {
  return (
    <VapiWidget
      assistantId="61890516-bcfe-49d1-a54b-9ab45e6243b8"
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

export default EnglishAssist;
