import { useEffect, useState } from "react";
import socket from "../api/socket";

export default function useStoryStream() {
  const [story, setStory] = useState("");

  useEffect(() => {
    socket.on("storyUpdate", (chunk: string) => {
      setStory((prev) => prev + chunk);
    });

    return () => {
      socket.off("storyUpdate");
    };
  }, []);

  return story;
}
