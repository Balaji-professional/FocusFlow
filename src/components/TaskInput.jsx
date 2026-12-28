
import AddBoxIcon from "@mui/icons-material/AddBox";

function TaskInput(props) {
  return (
    <form
      className="task-input"
      onSubmit={(event) => {
        event.preventDefault();
        props.addTask();
      }}
    >
      <input
        type="text"
        placeholder="What do you want to accomplish?"
        value={props.task}
        onChange={(event) =>
          props.setTask(event.target.value)
        }
      />

      <button type="submit" title="Add task">
        <AddBoxIcon />
      </button>
    </form>
  );
}

export default TaskInput;
