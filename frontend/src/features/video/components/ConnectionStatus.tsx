import { useVideo } from "../hooks/useVideo";

export default function ConnectionStatus() {

  const {
    status,
  } = useVideo();

  const getStatusColor = () => {

    switch (status) {

      case "connected":
        return "bg-green-500";

      case "connecting":
        return "bg-yellow-500";

      case "disconnected":
        return "bg-red-500";

      default:
        return "bg-gray-500";

    }

  };

  return (

    <div
      className="
        flex
        items-center
        gap-3
        rounded-full
        bg-black/70
        px-5
        py-3
        text-white
        backdrop-blur-md
      "
    >

      <div
        className={`
          h-3
          w-3
          rounded-full
          ${getStatusColor()}
        `}
      />

      <span
        className="
          text-sm
          font-medium
          capitalize
        "
      >
        {status}
      </span>

    </div>

  );

}