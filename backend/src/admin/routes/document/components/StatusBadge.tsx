import { Badge as MedusaBadge} from "@medusajs/ui"

function StatusBadge(arg: {status: string}) {

    let color: "orange" | "grey" | "green" | "red" | "blue" | "purple" | undefined;

    switch(arg.status){
        case 'AI generated': color = "purple"; break;
        case '-': color = "grey"; break;
        case 'Uploaded manually': color = "orange"; break;
        case 'Confirmed': color = "blue"; break;
        case 'Sent': color = "green"; break;
        default: color = "grey"; break;
    }

  return (<MedusaBadge color={color}>{arg.status}</MedusaBadge>)
}

export default StatusBadge