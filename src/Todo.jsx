// export default function ToDo({ task, isDone, time = 0 }) {
//   return (
//     <li>
//       Task: {task} {isDone}
//     </li>
//   );
// }

// export default function ToDo({ task, isDone, time = 0 }) {
//   if (isDone) {
//     return (
//       <li>
//         Done:{task} Time: {time}
//       </li>
//     );
//   } else {
//     return <li>Pending: {task}</li>;
//   }
// }

// conditional rendering 3: ternary
// export default function ToDo({ task, isDone, time = 0 }) {
//   return isDone ? (
//     <li>
//       Done:{task} {time}
//     </li>
//   ) : (
//     <li>pending:{task}</li>
//   );
// }

// conditional rendering 4: && => shudhu true hole return korbe
// export default function ToDo({ task, isDone, time = 0 }) {
//   return (
//     isDone && (
//       <li>
//         Done: {task} time: {time}
//       </li>
//     )
//   );
// }

// conditional rendering 5: && => shudhu false hole return korbe
// export default function ToDo({ task, isDone, time = 0 }) {
//   return (
//     isDone || (
//       <li>
//         Not Done: {task} time: {time}
//       </li>
//     )
//   );
// }

// conditional rendering 6: use variable
// export default function ToDo({ task, isDone, time = 0 }) {
//   let displayTime = time ? time : 100;
//   let listItem;
//   if (isDone) {
//     listItem = (
//       <li>
//         Done:{task} Time: {displayTime}
//       </li>
//     );
//   } else {
//     listItem = <li>Pending: {task}</li>;
//   }
//   return listItem;
// }
