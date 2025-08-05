import React from 'react';
import { VapiWidget } from '@vapi-ai/client-sdk-react';

interface AssistantType {
  assistantType: 'voice' | 'chat';
}

const RussianAssist = ({ assistantType }: AssistantType) => {
  return (
    <VapiWidget
      assistantId="c5fa9304-9382-418d-8399-4d85fc97d776"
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

export default RussianAssist;
