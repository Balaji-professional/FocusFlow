
import { useState } from "react";

import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";
import StarIcon from "@mui/icons-material/Star";
import DateRangeIcon from "@mui/icons-material/DateRange";

function TaskItem(props) {
  const [isEditing, setIsEditing] = useState(false);

  const [editedText, setEditedText] = useState(
    props.item.text
  );

  // Save edited task
  function saveTask() {
    if (editedText.trim() !== "") {
      props.editTask(
        props.item.id,
        editedText.trim()
      );

      setIsEditing(false);
    }
  }

  return (
    <li className="task-item">

      {/* Checkbox */}
      <input
        type="checkbox"
        checked={props.item.completed}
        onChange={() =>
          props.toggleTask(props.item.id)
        }
      />

      {/* Task name and creation date/time */}
      {isEditing ? (
        <input
          className="edit-input"
          value={editedText}
          onChange={(event) =>
            setEditedText(event.target.value)
          }
        />
      ) : (
        <div className="task-details">

          <span
            className={
              props.item.completed ? "completed" : ""
            }
          >
            {props.item.text}
          </span>

          {props.item.createdAt && (
            <small className="task-created">
              <DateRangeIcon className="calendar-icon" />
              {new Date(
                props.item.createdAt
              ).toLocaleDateString("en-IN")}
              {" · "}
              {new Date(
                props.item.createdAt
              ).toLocaleTimeString("en-IN", {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true
              })}
            </small>
          )}

        </div>
      )}

      {/* Important */}
      <button
        className={
          props.item.important
            ? "important-button selected"
            : "important-button"
        }
        onClick={() =>
          props.toggleImportant(props.item.id)
        }
        title="Mark important"
      >
        <StarIcon fontSize="small" />
      </button>

      {/* Edit and Save */}
      {isEditing ? (
        <>
          <button
            className="action-button"
            onClick={saveTask}
            title="Save"
          >
            <SaveIcon fontSize="small" />
          </button>

          <button
            className="action-button"
            onClick={() => {
              setEditedText(props.item.text);
              setIsEditing(false);
            }}
            title="Cancel"
          >
            <CloseIcon fontSize="small" />
          </button>
        </>
      ) : (
        <button
          className="action-button"
          onClick={() => {
            setEditedText(props.item.text);
            setIsEditing(true);
          }}
          title="Edit"
        >
          <EditIcon fontSize="small" />
        </button>
      )}

      {/* Delete */}
      <button
        className="delete-button"
        onClick={() =>
          props.deleteTask(props.item.id)
        }
        title="Delete"
      >
        <DeleteIcon fontSize="small" />
      </button>

    </li>
  );
}

export default TaskItem;
