import {Button} from "./Button";
import {button} from "../data/massages/en.json";
const u = button.Undo;
export const UndoButton = () => {
    return (
        <Button variant="ghost">
            {u}
        </Button>
    )
};