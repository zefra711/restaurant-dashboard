import { useEffect } from 'react';
import { VAPI_SCRIPT_URL } from '.';

interface AssistantType {
  assistantType: string;
}

const RussianAssist = ({ assistantType }: AssistantType) => {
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
      assistant-id="c5fa9304-9382-418d-8399-4d85fc97d776"
      public-key="5567de61-0458-4a2c-a522-40c9f609b897"
      mode={assistantType}
    ></vapi-widget>
  );
};

export default RussianAssist;
