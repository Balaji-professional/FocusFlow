import TaskItem from "./TaskItem";

function TaskList(props) {
  return (
    <ul className="task-list">
      {props.tasks.map((item) => (
        <TaskItem
          key={item.id}
          item={item}
          deleteTask={props.deleteTask}
          toggleTask={props.toggleTask}
          editTask={props.editTask}
          toggleImportant={props.toggleImportant}
        />
      ))}
    </ul>
  );
}

export default TaskList;