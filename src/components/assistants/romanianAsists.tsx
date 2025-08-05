import { useEffect } from 'react';
import { VAPI_SCRIPT_URL } from '.';

interface AssistantType {
  assistantType: string;
}

const RomanianAssist = ({ assistantType }: AssistantType) => {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = VAPI_SCRIPT_URL;
    script.async = true;
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  });

  return (
    <vapi-widget
      assistant-id="9f75f5b7-3fff-4e35-90b9-8e0e8e810921"
      public-key="5567de61-0458-4a2c-a522-40c9f609b897"
      mode={assistantType}
    ></vapi-widget>
  );
};

export default RomanianAssist;
