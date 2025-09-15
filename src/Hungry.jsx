export default function Hungry({ name, isHungry }) {
  if (isHungry) {
    return <li>{name} is hungry</li>;
  } else {
    return <li>{name} is not hungry</li>;
  }
}
