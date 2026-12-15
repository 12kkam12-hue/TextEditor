import {Button} from "./Button"; 
import {button} from "../data/massages/en.json";
const r = button.Redo;

export const RedoButton = () => {
    return (
        <Button variant="ghost">
            {r}
        </Button>
    )
};