import {Button} from "./Button"; 
import {button} from "../data/massages/en.json";
const s = button.Save;
export const SaveButton  = () => {
    return (
        <Button variant="primary" shortcut="Ctrl+S" >
            {s}
        </Button>
    )
};