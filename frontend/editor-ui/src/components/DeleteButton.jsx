import {Button} from "./Button"; 
import {button} from "../data/massages/en.json";

const d = button.Delete ; 
export const DeleteButton = () => {
    return (
        <Button variant="danger " shortcut="Ctrl+Z">
            {d}
        </Button>
    )
};