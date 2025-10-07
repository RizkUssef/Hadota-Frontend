import React from "react";
import seenMsg from "../../assets/Logo.svg"
import deliveredMsg from "../../assets/delivered.svg";
import sentMsg from "../../assets/sent.svg";

const MsgStatus = ({status}) => {
    console.log(status);
  switch (status) {
    case "sent":
      return (
        <img src={sentMsg} alt="sent" className="inline w-6 mx-1" />
      );
      break;
    case "delivered":
      return (
        <img src={deliveredMsg} alt="delivered" className="inline w-7 mx-1" />
      );
        break;
    case "read":
      return <img src={seenMsg} alt="read" className="inline w-7 mx-1" />;
        break;
    default:
      return (
        <img src={sentMsg} alt="sent nhjjuilk" className="inline w-6 mx-1" />
      );
  }
};

export default MsgStatus;
