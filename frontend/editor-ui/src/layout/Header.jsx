import {DeleteButton} from "../components/DeleteButton";
import {SaveButton} from "../components/SaveButton";
import {RedoButton} from "../components/RedoButton";
import {UndoButton} from "../components/UndoButton";
import {SearchBar} from "../components/SearchBar";

export const Header = () => {
    return (
        <header className="header-container">
            <DeleteButton />
            <SaveButton />
            <RedoButton />
            <UndoButton />
            <SearchBar />
        </header>
    )
}