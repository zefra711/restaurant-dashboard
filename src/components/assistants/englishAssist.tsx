import { useEffect } from 'react';
import { VAPI_SCRIPT_URL } from '.';

interface AssistantType {
  assistantType: string;
}

const EnglishAssist = ({ assistantType }: AssistantType) => {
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
      assistant-id="61890516-bcfe-49d1-a54b-9ab45e6243b8"
      public-key="5567de61-0458-4a2c-a522-40c9f609b897"
      mode={assistantType}
    ></vapi-widget>
  );
};

export default EnglishAssist;
