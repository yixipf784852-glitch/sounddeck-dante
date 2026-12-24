const asset = (name) => new URL(name.includes('?') ? name : `${name}?v=15`, import.meta.url).href;

export const p5rEntry = {
  no: '12',
  id: 'p5r',
  en: 'PERSONA 5',
  name: 'Persona 5',
  sub: 'TAKE YOUR HEART',
  cat: 'dark',
  c1: '#dc0414',
  c2: '#16e2ff',
  cover: asset('cover.webp'),
  bg: asset('gallery_bg.webp'),
  bgPos: '38% center',
};

const RINGS_SVG = `<svg class="p5fw-rings-svg" viewBox="-150 -90 300 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <rect x="-150" y="-90" width="300" height="180" fill="#08080b"/>
  <g class="p5fw-rings-grp">
    <path class="p5fw-ring p5fw-rk12" d="M105.6,0.0L105.2,10.4L103.8,20.6L101.2,30.7L97.6,40.4L93.0,49.7L87.4,58.4L81.0,66.4L73.7,73.7L65.8,80.2L57.3,85.8L48.3,90.4L39.0,94.2L29.4,97.0L19.7,98.9L9.8,99.9L0.0,100.0L-9.8,99.2L-19.4,97.6L-28.8,95.1L-38.0,91.8L-46.8,87.6L-55.2,82.6L-63.0,76.8L-70.2,70.2L-76.7,63.0L-82.4,55.1L-87.2,46.6L-91.1,37.7L-93.9,28.5L-95.8,19.1L-96.6,9.5L-96.5,0.0L-95.4,-9.4L-93.4,-18.6L-90.6,-27.5L-87.0,-36.0L-82.7,-44.2L-77.7,-51.9L-72.1,-59.2L-66.0,-66.0L-59.3,-72.3L-52.1,-78.0L-44.5,-83.2L-36.3,-87.7L-27.7,-91.4L-18.8,-94.5L-9.5,-96.6L-0.0,-97.9L9.7,-98.2L19.4,-97.6L29.1,-95.9L38.6,-93.2L47.9,-89.5L56.7,-84.9L65.1,-79.3L72.9,-72.9L80.0,-65.7L86.4,-57.7L92.0,-49.2L96.7,-40.0L100.4,-30.5L103.2,-20.5L104.9,-10.3Z" fill="#08080b"/>
    <path class="p5fw-ring p5fw-rk11" d="M105.6,0.0L105.2,10.4L103.8,20.6L101.2,30.7L97.6,40.4L93.0,49.7L87.4,58.4L81.0,66.4L73.7,73.7L65.8,80.2L57.3,85.8L48.3,90.4L39.0,94.2L29.4,97.0L19.7,98.9L9.8,99.9L0.0,100.0L-9.8,99.2L-19.4,97.6L-28.8,95.1L-38.0,91.8L-46.8,87.6L-55.2,82.6L-63.0,76.8L-70.2,70.2L-76.7,63.0L-82.4,55.1L-87.2,46.6L-91.1,37.7L-93.9,28.5L-95.8,19.1L-96.6,9.5L-96.5,0.0L-95.4,-9.4L-93.4,-18.6L-90.6,-27.5L-87.0,-36.0L-82.7,-44.2L-77.7,-51.9L-72.1,-59.2L-66.0,-66.0L-59.3,-72.3L-52.1,-78.0L-44.5,-83.2L-36.3,-87.7L-27.7,-91.4L-18.8,-94.5L-9.5,-96.6L-0.0,-97.9L9.7,-98.2L19.4,-97.6L29.1,-95.9L38.6,-93.2L47.9,-89.5L56.7,-84.9L65.1,-79.3L72.9,-72.9L80.0,-65.7L86.4,-57.7L92.0,-49.2L96.7,-40.0L100.4,-30.5L103.2,-20.5L104.9,-10.3Z" fill="#dc0414"/>
    <path class="p5fw-ring p5fw-rk10" d="M105.6,0.0L105.2,10.4L103.8,20.6L101.2,30.7L97.6,40.4L93.0,49.7L87.4,58.4L81.0,66.4L73.7,73.7L65.8,80.2L57.3,85.8L48.3,90.4L39.0,94.2L29.4,97.0L19.7,98.9L9.8,99.9L0.0,100.0L-9.8,99.2L-19.4,97.6L-28.8,95.1L-38.0,91.8L-46.8,87.6L-55.2,82.6L-63.0,76.8L-70.2,70.2L-76.7,63.0L-82.4,55.1L-87.2,46.6L-91.1,37.7L-93.9,28.5L-95.8,19.1L-96.6,9.5L-96.5,0.0L-95.4,-9.4L-93.4,-18.6L-90.6,-27.5L-87.0,-36.0L-82.7,-44.2L-77.7,-51.9L-72.1,-59.2L-66.0,-66.0L-59.3,-72.3L-52.1,-78.0L-44.5,-83.2L-36.3,-87.7L-27.7,-91.4L-18.8,-94.5L-9.5,-96.6L-0.0,-97.9L9.7,-98.2L19.4,-97.6L29.1,-95.9L38.6,-93.2L47.9,-89.5L56.7,-84.9L65.1,-79.3L72.9,-72.9L80.0,-65.7L86.4,-57.7L92.0,-49.2L96.7,-40.0L100.4,-30.5L103.2,-20.5L104.9,-10.3Z" fill="#08080b"/>
    <path class="p5fw-ring p5fw-rk9" d="M105.6,0.0L105.2,10.4L103.8,20.6L101.2,30.7L97.6,40.4L93.0,49.7L87.4,58.4L81.0,66.4L73.7,73.7L65.8,80.2L57.3,85.8L48.3,90.4L39.0,94.2L29.4,97.0L19.7,98.9L9.8,99.9L0.0,100.0L-9.8,99.2L-19.4,97.6L-28.8,95.1L-38.0,91.8L-46.8,87.6L-55.2,82.6L-63.0,76.8L-70.2,70.2L-76.7,63.0L-82.4,55.1L-87.2,46.6L-91.1,37.7L-93.9,28.5L-95.8,19.1L-96.6,9.5L-96.5,0.0L-95.4,-9.4L-93.4,-18.6L-90.6,-27.5L-87.0,-36.0L-82.7,-44.2L-77.7,-51.9L-72.1,-59.2L-66.0,-66.0L-59.3,-72.3L-52.1,-78.0L-44.5,-83.2L-36.3,-87.7L-27.7,-91.4L-18.8,-94.5L-9.5,-96.6L-0.0,-97.9L9.7,-98.2L19.4,-97.6L29.1,-95.9L38.6,-93.2L47.9,-89.5L56.7,-84.9L65.1,-79.3L72.9,-72.9L80.0,-65.7L86.4,-57.7L92.0,-49.2L96.7,-40.0L100.4,-30.5L103.2,-20.5L104.9,-10.3Z" fill="#dc0414"/>
    <path class="p5fw-ring p5fw-rk8" d="M105.6,0.0L105.2,10.4L103.8,20.6L101.2,30.7L97.6,40.4L93.0,49.7L87.4,58.4L81.0,66.4L73.7,73.7L65.8,80.2L57.3,85.8L48.3,90.4L39.0,94.2L29.4,97.0L19.7,98.9L9.8,99.9L0.0,100.0L-9.8,99.2L-19.4,97.6L-28.8,95.1L-38.0,91.8L-46.8,87.6L-55.2,82.6L-63.0,76.8L-70.2,70.2L-76.7,63.0L-82.4,55.1L-87.2,46.6L-91.1,37.7L-93.9,28.5L-95.8,19.1L-96.6,9.5L-96.5,0.0L-95.4,-9.4L-93.4,-18.6L-90.6,-27.5L-87.0,-36.0L-82.7,-44.2L-77.7,-51.9L-72.1,-59.2L-66.0,-66.0L-59.3,-72.3L-52.1,-78.0L-44.5,-83.2L-36.3,-87.7L-27.7,-91.4L-18.8,-94.5L-9.5,-96.6L-0.0,-97.9L9.7,-98.2L19.4,-97.6L29.1,-95.9L38.6,-93.2L47.9,-89.5L56.7,-84.9L65.1,-79.3L72.9,-72.9L80.0,-65.7L86.4,-57.7L92.0,-49.2L96.7,-40.0L100.4,-30.5L103.2,-20.5L104.9,-10.3Z" fill="#08080b"/>
    <path class="p5fw-ring p5fw-rk7" d="M105.6,0.0L105.2,10.4L103.8,20.6L101.2,30.7L97.6,40.4L93.0,49.7L87.4,58.4L81.0,66.4L73.7,73.7L65.8,80.2L57.3,85.8L48.3,90.4L39.0,94.2L29.4,97.0L19.7,98.9L9.8,99.9L0.0,100.0L-9.8,99.2L-19.4,97.6L-28.8,95.1L-38.0,91.8L-46.8,87.6L-55.2,82.6L-63.0,76.8L-70.2,70.2L-76.7,63.0L-82.4,55.1L-87.2,46.6L-91.1,37.7L-93.9,28.5L-95.8,19.1L-96.6,9.5L-96.5,0.0L-95.4,-9.4L-93.4,-18.6L-90.6,-27.5L-87.0,-36.0L-82.7,-44.2L-77.7,-51.9L-72.1,-59.2L-66.0,-66.0L-59.3,-72.3L-52.1,-78.0L-44.5,-83.2L-36.3,-87.7L-27.7,-91.4L-18.8,-94.5L-9.5,-96.6L-0.0,-97.9L9.7,-98.2L19.4,-97.6L29.1,-95.9L38.6,-93.2L47.9,-89.5L56.7,-84.9L65.1,-79.3L72.9,-72.9L80.0,-65.7L86.4,-57.7L92.0,-49.2L96.7,-40.0L100.4,-30.5L103.2,-20.5L104.9,-10.3Z" fill="#dc0414"/>
    <path class="p5fw-ring p5fw-rk6" d="M105.6,0.0L105.2,10.4L103.8,20.6L101.2,30.7L97.6,40.4L93.0,49.7L87.4,58.4L81.0,66.4L73.7,73.7L65.8,80.2L57.3,85.8L48.3,90.4L39.0,94.2L29.4,97.0L19.7,98.9L9.8,99.9L0.0,100.0L-9.8,99.2L-19.4,97.6L-28.8,95.1L-38.0,91.8L-46.8,87.6L-55.2,82.6L-63.0,76.8L-70.2,70.2L-76.7,63.0L-82.4,55.1L-87.2,46.6L-91.1,37.7L-93.9,28.5L-95.8,19.1L-96.6,9.5L-96.5,0.0L-95.4,-9.4L-93.4,-18.6L-90.6,-27.5L-87.0,-36.0L-82.7,-44.2L-77.7,-51.9L-72.1,-59.2L-66.0,-66.0L-59.3,-72.3L-52.1,-78.0L-44.5,-83.2L-36.3,-87.7L-27.7,-91.4L-18.8,-94.5L-9.5,-96.6L-0.0,-97.9L9.7,-98.2L19.4,-97.6L29.1,-95.9L38.6,-93.2L47.9,-89.5L56.7,-84.9L65.1,-79.3L72.9,-72.9L80.0,-65.7L86.4,-57.7L92.0,-49.2L96.7,-40.0L100.4,-30.5L103.2,-20.5L104.9,-10.3Z" fill="#08080b"/>
    <path class="p5fw-ring p5fw-rk5" d="M105.6,0.0L105.2,10.4L103.8,20.6L101.2,30.7L97.6,40.4L93.0,49.7L87.4,58.4L81.0,66.4L73.7,73.7L65.8,80.2L57.3,85.8L48.3,90.4L39.0,94.2L29.4,97.0L19.7,98.9L9.8,99.9L0.0,100.0L-9.8,99.2L-19.4,97.6L-28.8,95.1L-38.0,91.8L-46.8,87.6L-55.2,82.6L-63.0,76.8L-70.2,70.2L-76.7,63.0L-82.4,55.1L-87.2,46.6L-91.1,37.7L-93.9,28.5L-95.8,19.1L-96.6,9.5L-96.5,0.0L-95.4,-9.4L-93.4,-18.6L-90.6,-27.5L-87.0,-36.0L-82.7,-44.2L-77.7,-51.9L-72.1,-59.2L-66.0,-66.0L-59.3,-72.3L-52.1,-78.0L-44.5,-83.2L-36.3,-87.7L-27.7,-91.4L-18.8,-94.5L-9.5,-96.6L-0.0,-97.9L9.7,-98.2L19.4,-97.6L29.1,-95.9L38.6,-93.2L47.9,-89.5L56.7,-84.9L65.1,-79.3L72.9,-72.9L80.0,-65.7L86.4,-57.7L92.0,-49.2L96.7,-40.0L100.4,-30.5L103.2,-20.5L104.9,-10.3Z" fill="#dc0414"/>
    <path class="p5fw-ring p5fw-rk4" d="M105.6,0.0L105.2,10.4L103.8,20.6L101.2,30.7L97.6,40.4L93.0,49.7L87.4,58.4L81.0,66.4L73.7,73.7L65.8,80.2L57.3,85.8L48.3,90.4L39.0,94.2L29.4,97.0L19.7,98.9L9.8,99.9L0.0,100.0L-9.8,99.2L-19.4,97.6L-28.8,95.1L-38.0,91.8L-46.8,87.6L-55.2,82.6L-63.0,76.8L-70.2,70.2L-76.7,63.0L-82.4,55.1L-87.2,46.6L-91.1,37.7L-93.9,28.5L-95.8,19.1L-96.6,9.5L-96.5,0.0L-95.4,-9.4L-93.4,-18.6L-90.6,-27.5L-87.0,-36.0L-82.7,-44.2L-77.7,-51.9L-72.1,-59.2L-66.0,-66.0L-59.3,-72.3L-52.1,-78.0L-44.5,-83.2L-36.3,-87.7L-27.7,-91.4L-18.8,-94.5L-9.5,-96.6L-0.0,-97.9L9.7,-98.2L19.4,-97.6L29.1,-95.9L38.6,-93.2L47.9,-89.5L56.7,-84.9L65.1,-79.3L72.9,-72.9L80.0,-65.7L86.4,-57.7L92.0,-49.2L96.7,-40.0L100.4,-30.5L103.2,-20.5L104.9,-10.3Z" fill="#08080b"/>
    <path class="p5fw-ring p5fw-rk3" d="M105.6,0.0L105.2,10.4L103.8,20.6L101.2,30.7L97.6,40.4L93.0,49.7L87.4,58.4L81.0,66.4L73.7,73.7L65.8,80.2L57.3,85.8L48.3,90.4L39.0,94.2L29.4,97.0L19.7,98.9L9.8,99.9L0.0,100.0L-9.8,99.2L-19.4,97.6L-28.8,95.1L-38.0,91.8L-46.8,87.6L-55.2,82.6L-63.0,76.8L-70.2,70.2L-76.7,63.0L-82.4,55.1L-87.2,46.6L-91.1,37.7L-93.9,28.5L-95.8,19.1L-96.6,9.5L-96.5,0.0L-95.4,-9.4L-93.4,-18.6L-90.6,-27.5L-87.0,-36.0L-82.7,-44.2L-77.7,-51.9L-72.1,-59.2L-66.0,-66.0L-59.3,-72.3L-52.1,-78.0L-44.5,-83.2L-36.3,-87.7L-27.7,-91.4L-18.8,-94.5L-9.5,-96.6L-0.0,-97.9L9.7,-98.2L19.4,-97.6L29.1,-95.9L38.6,-93.2L47.9,-89.5L56.7,-84.9L65.1,-79.3L72.9,-72.9L80.0,-65.7L86.4,-57.7L92.0,-49.2L96.7,-40.0L100.4,-30.5L103.2,-20.5L104.9,-10.3Z" fill="#dc0414"/>
    <path class="p5fw-ring p5fw-rk2" d="M105.6,0.0L105.2,10.4L103.8,20.6L101.2,30.7L97.6,40.4L93.0,49.7L87.4,58.4L81.0,66.4L73.7,73.7L65.8,80.2L57.3,85.8L48.3,90.4L39.0,94.2L29.4,97.0L19.7,98.9L9.8,99.9L0.0,100.0L-9.8,99.2L-19.4,97.6L-28.8,95.1L-38.0,91.8L-46.8,87.6L-55.2,82.6L-63.0,76.8L-70.2,70.2L-76.7,63.0L-82.4,55.1L-87.2,46.6L-91.1,37.7L-93.9,28.5L-95.8,19.1L-96.6,9.5L-96.5,0.0L-95.4,-9.4L-93.4,-18.6L-90.6,-27.5L-87.0,-36.0L-82.7,-44.2L-77.7,-51.9L-72.1,-59.2L-66.0,-66.0L-59.3,-72.3L-52.1,-78.0L-44.5,-83.2L-36.3,-87.7L-27.7,-91.4L-18.8,-94.5L-9.5,-96.6L-0.0,-97.9L9.7,-98.2L19.4,-97.6L29.1,-95.9L38.6,-93.2L47.9,-89.5L56.7,-84.9L65.1,-79.3L72.9,-72.9L80.0,-65.7L86.4,-57.7L92.0,-49.2L96.7,-40.0L100.4,-30.5L103.2,-20.5L104.9,-10.3Z" fill="#08080b"/>
    <path class="p5fw-ring p5fw-rk1" d="M105.6,0.0L105.2,10.4L103.8,20.6L101.2,30.7L97.6,40.4L93.0,49.7L87.4,58.4L81.0,66.4L73.7,73.7L65.8,80.2L57.3,85.8L48.3,90.4L39.0,94.2L29.4,97.0L19.7,98.9L9.8,99.9L0.0,100.0L-9.8,99.2L-19.4,97.6L-28.8,95.1L-38.0,91.8L-46.8,87.6L-55.2,82.6L-63.0,76.8L-70.2,70.2L-76.7,63.0L-82.4,55.1L-87.2,46.6L-91.1,37.7L-93.9,28.5L-95.8,19.1L-96.6,9.5L-96.5,0.0L-95.4,-9.4L-93.4,-18.6L-90.6,-27.5L-87.0,-36.0L-82.7,-44.2L-77.7,-51.9L-72.1,-59.2L-66.0,-66.0L-59.3,-72.3L-52.1,-78.0L-44.5,-83.2L-36.3,-87.7L-27.7,-91.4L-18.8,-94.5L-9.5,-96.6L-0.0,-97.9L9.7,-98.2L19.4,-97.6L29.1,-95.9L38.6,-93.2L47.9,-89.5L56.7,-84.9L65.1,-79.3L72.9,-72.9L80.0,-65.7L86.4,-57.7L92.0,-49.2L96.7,-40.0L100.4,-30.5L103.2,-20.5L104.9,-10.3Z" fill="#dc0414"/>
    <path class="p5fw-ring p5fw-rk0" d="M105.6,0.0L105.2,10.4L103.8,20.6L101.2,30.7L97.6,40.4L93.0,49.7L87.4,58.4L81.0,66.4L73.7,73.7L65.8,80.2L57.3,85.8L48.3,90.4L39.0,94.2L29.4,97.0L19.7,98.9L9.8,99.9L0.0,100.0L-9.8,99.2L-19.4,97.6L-28.8,95.1L-38.0,91.8L-46.8,87.6L-55.2,82.6L-63.0,76.8L-70.2,70.2L-76.7,63.0L-82.4,55.1L-87.2,46.6L-91.1,37.7L-93.9,28.5L-95.8,19.1L-96.6,9.5L-96.5,0.0L-95.4,-9.4L-93.4,-18.6L-90.6,-27.5L-87.0,-36.0L-82.7,-44.2L-77.7,-51.9L-72.1,-59.2L-66.0,-66.0L-59.3,-72.3L-52.1,-78.0L-44.5,-83.2L-36.3,-87.7L-27.7,-91.4L-18.8,-94.5L-9.5,-96.6L-0.0,-97.9L9.7,-98.2L19.4,-97.6L29.1,-95.9L38.6,-93.2L47.9,-89.5L56.7,-84.9L65.1,-79.3L72.9,-72.9L80.0,-65.7L86.4,-57.7L92.0,-49.2L96.7,-40.0L100.4,-30.5L103.2,-20.5L104.9,-10.3Z" fill="#08080b"/>
    <path class="p5fw-ring p5fw-rkm1" d="M105.6,0.0L105.2,10.4L103.8,20.6L101.2,30.7L97.6,40.4L93.0,49.7L87.4,58.4L81.0,66.4L73.7,73.7L65.8,80.2L57.3,85.8L48.3,90.4L39.0,94.2L29.4,97.0L19.7,98.9L9.8,99.9L0.0,100.0L-9.8,99.2L-19.4,97.6L-28.8,95.1L-38.0,91.8L-46.8,87.6L-55.2,82.6L-63.0,76.8L-70.2,70.2L-76.7,63.0L-82.4,55.1L-87.2,46.6L-91.1,37.7L-93.9,28.5L-95.8,19.1L-96.6,9.5L-96.5,0.0L-95.4,-9.4L-93.4,-18.6L-90.6,-27.5L-87.0,-36.0L-82.7,-44.2L-77.7,-51.9L-72.1,-59.2L-66.0,-66.0L-59.3,-72.3L-52.1,-78.0L-44.5,-83.2L-36.3,-87.7L-27.7,-91.4L-18.8,-94.5L-9.5,-96.6L-0.0,-97.9L9.7,-98.2L19.4,-97.6L29.1,-95.9L38.6,-93.2L47.9,-89.5L56.7,-84.9L65.1,-79.3L72.9,-72.9L80.0,-65.7L86.4,-57.7L92.0,-49.2L96.7,-40.0L100.4,-30.5L103.2,-20.5L104.9,-10.3Z" fill="#dc0414"/>
  </g>
  <g class="p5fw-ink-specks" fill="#07070a" opacity="0.58">
    <circle cx="-116" cy="54" r="2.1"/>
    <circle cx="-111" cy="58" r="1.1"/>
    <circle cx="-122" cy="-52" r="1.6"/>
    <circle cx="118" cy="-56" r="1.9"/>
    <circle cx="124" cy="-51" r="1.0"/>
  </g>
</svg>`;

export const callingCardShell = `<div class="st-music-sounddeck-fw-shell p5fw-shell" id="st-music-sounddeck-fw-p5r">
  <div class="p5fw-tilt-rig">
    <div class="p5fw-actor" title="单击展开 / 收起主界面 · 双击翻转怪盗预告信与歌词 · 按住拖动位置">
      <div class="p5fw-jagged-w" aria-hidden="true"></div>
      <div class="p5fw-jagged-b" aria-hidden="true"></div>
      <div class="p5fw-body">
        ${RINGS_SVG}
        <div class="p5fw-face p5fw-face-back">
          <img class="p5fw-emblem-img" alt="Phantom Thieves" draggable="false" />
        </div>
        <div class="p5fw-face p5fw-face-front">
          <div class="p5fw-card-vignette" aria-hidden="true"></div>
          <div class="p5fw-ransom-layout">
            <div class="p5fw-ransom-head" aria-label="当前曲名"></div>
            <div class="p5fw-ransom-stage">
              <div class="p5fw-ransom-line"></div>
            </div>
            <div class="p5fw-ransom-foot">
              <span class="p5fw-rtime">待命</span>
              <button type="button" class="p5fw-rbtn sub b1 p5fw-act" data-p5fw-act="back10" title="后退 10 秒" aria-label="后退 10 秒"><span>«</span></button>
              <button type="button" class="p5fw-rbtn play p5fw-act" data-p5fw-act="play" title="播放 / 暂停" aria-label="播放 / 暂停"><svg class="p5fw-ico-play" viewBox="0 0 10 10" aria-hidden="true"><polygon points="2.1,1.1 9.1,5 2.1,8.9" fill="currentColor"/></svg><svg class="p5fw-ico-pause" viewBox="0 0 10 10" aria-hidden="true"><rect x="1.5" y="1.2" width="2.7" height="7.6" fill="currentColor"/><rect x="5.8" y="1.2" width="2.7" height="7.6" fill="currentColor"/></svg></button>
              <button type="button" class="p5fw-rbtn sub b2 p5fw-act" data-p5fw-act="fwd10" title="前进 10 秒" aria-label="前进 10 秒"><span>»</span></button>
            </div>
          </div>
          <div class="p5fw-prog-edge p5fw-act" data-p5fw-act="seek" title="点击跳转播放进度">
            <div class="p5fw-prog-fill"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`;

const PALM_COMMANDS = [
  {
    idx: 0,
    tab: 'player',
    tr: 'tr_stage',
    num: '01',
    cn: '播放器',
    desc: 'STAGE · 歌词同步与时间轴舞台',
    word: '<b class="sans t1">P</b><b>L</b><b class="cut">A</b><b class="sans t2">Y</b><b class="sm">E</b><b class="sans t1">R</b>',
  },
  {
    idx: 1,
    tab: 'library',
    tr: 'tr_lib',
    num: '02',
    cn: '曲库',
    desc: 'LIBRARY · 载入已存曲目与解析备份',
    word: '<b class="sans t2">L</b><b class="sm">I</b><b class="cut">B</b><b class="sans t1">R</b><b>A</b><b class="sans t2">R</b><b class="sm">Y</b>',
  },
  {
    idx: 2,
    tab: 'lore',
    tr: 'tr_lore',
    num: '03',
    cn: '世界书',
    desc: 'LORE · 关联世界书条目与主 API 注入',
    word: '<b class="sans t1">W</b><b class="sm">O</b><b class="sans t2">R</b><b>L</b><b class="cut">D</b><b class="sans t1">B</b><b class="sm">O</b><b>O</b><b class="sans t2">K</b>',
  },
  {
    idx: 3,
    tab: 'settings',
    tr: 'tr_api',
    num: '04',
    cn: '副 API',
    desc: 'SUB-API · 副接口模型与解析载荷设定',
    word: '<b class="sans t2">S</b><b class="cut">U</b><b class="sans t1">B</b><b class="sm">-</b><b class="sans t2">A</b><b>P</b><b class="sans t1">I</b>',
  },
  {
    idx: 4,
    tab: 'skins',
    tr: '',
    num: '05',
    cn: '换肤',
    desc: 'SKINS · 打开全画幅主题切换展台',
    word: '<b class="sans t1">S</b><b class="cut">K</b><b class="sm">I</b><b class="sans t2">N</b><b class="sans t1">S</b>',
  },
];


const SNS_CAST = [
  { idx: 0,  id: 'joker',    code: 'JOKER',   cn: '雨宫莲',     col: 0, row: 0, sw: 'w', tab: 'player',   line: '目标的心之音轨已锁定，准备同步潜入。' },
  { idx: 1,  id: 'morgana',  code: 'MONA',    cn: '摩尔加纳',   col: 1, row: 0, sw: 'y', tab: 'player',   line: '吾辈把舞台音响调好了，放歌吧 Joker！' },
  { idx: 2,  id: 'ryuji',    code: 'SKULL',   cn: '坂本龙司',   col: 2, row: 0, sw: 'c', tab: 'player',   line: '喔噢！这首曲子的鼓点听着就让人热血沸腾啊！' },
  { idx: 3,  id: 'ann',      code: 'PANTHER', cn: '高卷杏',     col: 3, row: 0, sw: 'y', tab: 'player',   line: '副歌的旋律好棒，大家一起跟上节奏吧♪' },
  { idx: 4,  id: 'yusuke',   code: 'FOX',     cn: '喜多川祐介', col: 0, row: 1, sw: 'w', tab: 'lore',     line: '多么凛冽的音色……值得化作词句铭刻进世界书。' },
  { idx: 5,  id: 'makoto',   code: 'QUEEN',   cn: '新岛真',     col: 1, row: 1, sw: 'c', tab: 'settings', line: '副接口与解析模型运转正常，随时可以开始分析。' },
  { idx: 6,  id: 'futaba',   code: 'NAVI',    cn: '佐仓双叶',   col: 2, row: 1, sw: 'y', tab: 'library',  line: '嘿嘿，曲库档案和时间轴雷达全在本小姐掌握中！' },
  { idx: 7,  id: 'haru',     code: 'NOIR',    cn: '奥村春',     col: 3, row: 1, sw: 'w', tab: 'lore',     line: '旋律悄悄融进对话里了呢，真让人期待接下来的展开。' },
  { idx: 8,  id: 'akechi',   code: 'CROW',    cn: '明智吾郎',   col: 0, row: 2, sw: 'c', tab: 'settings', line: '很有意思的编曲结构，下一段的转折可别错过了。' },
  { idx: 9,  id: 'kasumi',   code: 'VIOLET',  cn: '芳泽霞',     col: 1, row: 2, sw: 'y', tab: 'skins',    line: '前辈！想换一套舞台装束的话，随时交给我吧！' },
  { idx: 10, id: 'sojiro',   code: 'BOSS',    cn: '佐仓惣治郎', col: 2, row: 2, sw: 'w', tab: 'library',  line: '哼，听累了就回卢布朗喝杯咖啡歇会儿。' },
  { idx: 11, id: 'caroline', code: 'WARDEN',  cn: '卡萝莉娜',   col: 3, row: 2, sw: 'y', tab: 'settings', line: '喂囚犯！还不快把新的音律呈上来接受检验！' },
  { idx: 12, id: 'justine',  code: 'WARDEN',  cn: '芮丝汀娜',   col: 0, row: 3, sw: 'c', tab: 'settings', line: '认知词轴的契约参数已经记录在案了，囚犯。' },
  { idx: 13, id: 'maruki',   code: 'COUNSEL', cn: '丸喜拓人',   col: 1, row: 3, sw: 'w', tab: 'lore',     line: '音乐能温柔地抚平心绪呢，挑一首慢慢听吧。' },
  { idx: 14, id: 'takemi',   code: 'CLINIC',  cn: '武见妙',     col: 2, row: 3, sw: 'c', tab: 'skins',    line: '脉搏和节拍同步得不错嘛，临床听感测试继续。' },
  { idx: 15, id: 'kawakami', code: 'BECKY',   cn: '川上贞代',   col: 3, row: 3, sw: 'y', tab: 'skins',    line: '真是的，深夜听歌也要注意休息啊主人♪' },
  { idx: 16, id: 'hifumi',   code: 'STAR',    cn: '东乡一二三', col: 0, row: 4, sw: 'w', tab: 'lore',     line: '这一拍切入对话的时机，简直宛如盘面妙手！' },
  { idx: 17, id: 'mishima',  code: 'ADMIN',   cn: '三岛由辉',   col: 1, row: 4, sw: 'c', tab: 'library',  line: '怪盗频道的曲目热度正在持续上升中！！' },
  { idx: 18, id: 'iwai',     code: 'GUNSHOP', cn: '岩井宗久',   col: 2, row: 4, sw: 'y', tab: 'library',  line: '挑首趁手的曲子带上吧，就像挑把好家伙一样。' },
  { idx: 19, id: 'hat',      code: 'PHANTOM', cn: '怪盗团徽标', col: 3, row: 4, sw: 'w', tab: 'start',    line: 'TAKE YOUR HEART · 心の怪盗団全员通讯在线。' },
];

const SNS_ROSTER_INDICES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];

const SNS_MAIN_CHANNELS = [
  { no: '01', tab: 'player',   title: '舞台 · 群聊同步歌词', desc: '19人轮唱对话流卡拉OK与音律装填', host: 1,  co: [2, 3, 8] },
  { no: '02', tab: 'library',  title: '曲库 · 卢布朗档案室', desc: '本地音频槽位、歌手筛选与解析备份', host: 6,  co: [10, 17, 18] },
  { no: '03', tab: 'lore',     title: '世界书 · 心象词轨注入', desc: '绑定酒馆世界书条目与提示词同步', host: 4,  co: [7, 13, 16] },
  { no: '04', tab: 'settings', title: '副 API · 天鹅绒接口', desc: '多模态解析模型、载荷格式与深度', host: 5,  co: [11, 12, 8] },
  { no: '05', tab: 'skins',    title: '换肤 · 怪盗变装画廊', desc: '打开全画幅展台 · 切换 12 套主题', host: 9,  co: [14, 15, 19] },
];

function snsAvStyle(charIdx) {
  const c = SNS_CAST[charIdx] || SNS_CAST[0];
  const px = (c.col * 100 / 3).toFixed(2);
  const py = (c.row * 100 / 4).toFixed(2);
  return `background-position:${px}% ${py}%;`;
}

function renderSnsAv(charIdx, extraCls = '') {
  const c = SNS_CAST[charIdx] || SNS_CAST[0];
  return `<span class="p5m-av sw-${c.sw} ${extraCls}" title="${c.code} · ${c.cn}"><i class="p5m-av-spr" style="${snsAvStyle(charIdx)}"></i></span>`;
}

const SUB_PLATES = {
  player: 'stage.webp',
  library: 'library.webp',
  lore: 'lore.webp',
  settings: 'api.webp',
};

const SUB_TR = {
  player: 'tr_stage',
  library: 'tr_lib',
  lore: 'tr_lore',
  settings: 'tr_api',
};

const TYPE_META = {
  all: { label: '全部类型', code: 'ALL' },
  vocal: { label: '人声歌曲', code: 'VOC' },
  inst: { label: '纯音乐', code: 'BGM' },
  has_audio: { label: '含本地音频', code: 'WAV' },
  no_audio: { label: '仅留解析', code: 'TXT' },
};

const TYPE_ORDER = ['all', 'vocal', 'inst', 'has_audio', 'no_audio'];

const SORT_META = {
  updated: { label: '最近更新', code: 'NEW' },
  artist: { label: '按歌手分组', code: 'ART' },
  title: { label: '按曲名排序', code: 'A-Z' },
};

const SORT_ORDER = ['updated', 'artist', 'title'];

const LIB_ROW_HINTS = [
  '载入左侧当前高亮曲目并切入播放器舞台（双击左侧曲目或再次点击已选封面也可直接播放）。',
  '输入曲名、歌手或歌词关键词实时过滤曲库；点击右侧白色胶囊可一键清空搜索词。',
  '按歌手或创作者分组查看已保存曲目（点击此行展开全部歌手列表）。',
  '点击循环切换筛选类型：全部类型 → 人声歌曲 → 纯音乐 → 含本地音频 → 仅留解析。',
  '点击循环切换左侧八槽曲目排序：最近更新 → 按歌手分组 → 按曲名排序。',
  '点击切换新曲目缓存策略：同时保存「歌曲+解析」或仅保存轻量「解析+封面」。',
  '导出 / 导入全曲库 JSON 解析备份，或清空本地音频缓存（永久保留全部解析与封面）。',
  '对左侧当前选中的单曲执行「绑定至当前音频」、「仅删音频留解析」或「永久删除」。',
];

function escapeText(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function mountP5R({
  panel,
  toggleBtn,
  skinBtn,
  skinOverlay,
  state,
  signal,
  formatTime,
  getCurrentPlaybackSec,
  getEffectiveDuration,
  seekRatio,
  switchTab,
  togglePlayPause,
  triggerToggleTap,
  makeDraggable,
  setVolumeRatio,
  getVolumeInfo,
  restore,
}) {
  const hostDoc = panel.ownerDocument;
  const hostWin = hostDoc.defaultView || window;
  const reduced = hostWin.matchMedia('(prefers-reduced-motion: reduce)');

  const link = hostDoc.createElement('link');
  link.rel = 'stylesheet';
  link.href = asset('skin.css?v=15');
  link.addEventListener('load', () => {
    if (isActive()) restore();
  }, { signal });
  hostDoc.head.append(link);

  const svgDefs = hostDoc.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svgDefs.setAttribute('aria-hidden', 'true');
  svgDefs.setAttribute('width', '0');
  svgDefs.setAttribute('height', '0');
  svgDefs.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none;';
  svgDefs.innerHTML = `<defs>
    <filter id="p5r-ink-weld" x="-22%" y="-28%" width="144%" height="156%">
      <feMorphology in="SourceAlpha" operator="dilate" radius="3.1" result="dilated"/>
      <feFlood flood-color="#050507" flood-opacity="1" result="ink"/>
      <feComposite in="ink" in2="dilated" operator="in" result="outline"/>
      <feMerge>
        <feMergeNode in="outline"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>`;
  panel.prepend(svgDefs);

  panel.style.setProperty('--p5-default-cover', `url("${asset('cover.webp')}")`);
  panel.style.setProperty('--p5-sns-bg', `url("${asset('sns_bg.webp')}")`);
  panel.style.setProperty('--p5-sns-cast', `url("${asset('sns_cast.webp')}")`);
  panel.style.setProperty('--p5-sns-sakura', `url("${asset('sns_sakura.webp')}")`);

  const stageHtml = `
    <div class="p5-only p5-stage-root" aria-hidden="true">
      <img class="p5-plate-img" alt="" draggable="false" />
    </div>
    <div class="p5-only p5-scene-start">
      <img class="p5-plate-img p5-start-img" alt="PERSONA 5 COVER" draggable="false" />
      <div class="p5-cover-ambient" aria-hidden="true">
        <div class="p5-cover-halftone"></div>
        <div class="p5-cover-sheen"></div>
        <svg class="p5-comic-glint g1" viewBox="0 0 40 40"><polygon points="20,1 23.5,16.5 39,20 23.5,23.5 20,39 16.5,23.5 1,20 16.5,16.5" fill="#fff7dc" stroke="#050507" stroke-width="2.2"/></svg>
        <svg class="p5-comic-glint g2" viewBox="0 0 40 40"><polygon points="20,2 23,17 38,20 23,23 20,38 17,23 2,20 17,17" fill="#fff7dc" stroke="#050507" stroke-width="2.2"/></svg>
        <svg class="p5-comic-glint g3" viewBox="0 0 36 36"><polygon points="18,2 20.8,15.2 34,18 20.8,20.8 18,34 15.2,20.8 2,18 15.2,15.2" fill="#ffe680" stroke="#050507" stroke-width="2.2"/></svg>
        <svg class="p5-comic-smoke s-cigar" viewBox="0 0 44 80"><path d="M24 76 C14 60, 32 46, 20 30 C12 18, 26 10, 22 2" fill="none" stroke="#f6f6f4" stroke-width="2.4" stroke-linecap="round"/></svg>
        <i class="p5-ember e1"></i>
        <i class="p5-ember e2"></i>
        <i class="p5-ember e3"></i>
        <i class="p5-ember e4"></i>
        <i class="p5-ember e5"></i>
      </div>
      <button type="button" class="p5-start-spot p5-muzzle-spot" title="点击枪口进入怪盗主菜单" aria-label="点击枪口进入主菜单">
        <svg class="p5-bore-smoke" viewBox="0 0 48 92" aria-hidden="true">
          <path d="M25 86 C15 68, 35 52, 21 34 C13 22, 29 12, 23 3" fill="none" stroke="#050507" stroke-width="4.4" stroke-linecap="round" opacity="0.55" />
          <path d="M25 86 C15 68, 35 52, 21 34 C13 22, 29 12, 23 3" fill="none" stroke="#f5f5f7" stroke-width="2.1" stroke-linecap="round" />
        </svg>
        <svg class="p5-muzzle-svg" viewBox="0 0 120 120" aria-hidden="true">
          <circle class="p5-mz-pulse" cx="60" cy="60" r="18" />
          <circle class="p5-mz-pulse p5-mz-pulse-b" cx="60" cy="60" r="18" />
          <g class="p5-mz-ring">
            <circle cx="60" cy="60" r="27" fill="none" stroke="#050507" stroke-width="4.8" stroke-dasharray="19 10 11 10" />
            <circle cx="60" cy="60" r="27" fill="none" stroke="#eb0628" stroke-width="2.4" stroke-dasharray="19 10 11 10" />
            <line x1="60" y1="18" x2="60" y2="33" stroke="#050507" stroke-width="4.2" />
            <line x1="60" y1="18" x2="60" y2="33" stroke="#ffffff" stroke-width="2.0" />
            <line x1="60" y1="87" x2="60" y2="102" stroke="#050507" stroke-width="4.2" />
            <line x1="60" y1="87" x2="60" y2="102" stroke="#ffffff" stroke-width="2.0" />
            <line x1="18" y1="60" x2="33" y2="60" stroke="#050507" stroke-width="4.2" />
            <line x1="18" y1="60" x2="33" y2="60" stroke="#eb0628" stroke-width="2.2" />
            <line x1="87" y1="60" x2="102" y2="60" stroke="#050507" stroke-width="4.2" />
            <line x1="87" y1="60" x2="102" y2="60" stroke="#eb0628" stroke-width="2.2" />
          </g>
          <g class="p5-mz-flare">
            <polygon points="60,24 63.5,54 88,43 66,58.5 96,60 66,62 86,79 62.5,65.5 60,96 57,65.5 34,78 54,62 24,60 54,58 34,42 57,54" fill="#eb0628" stroke="#050507" stroke-width="2.2" />
            <polygon points="60,33 62.4,56 79,48 64.5,59 87,60 64.5,61.5 78,73 61.8,64 60,87 58.2,64 42,72 55.5,61.5 33,60 55.5,58.5 42,47 58.2,56" fill="#fffaf0" />
            <circle cx="60" cy="60" r="3.6" fill="#ffffff" />
          </g>
        </svg>
        <span class="p5-mz-bang" aria-hidden="true">TAKE YOUR HEART</span>
      </button>
    </div>
    <div class="p5-only p5-scene-main">
      <img class="p5-plate-img p5-main-img" alt="" draggable="false" />
      <img class="p5-num-patch" alt="" draggable="false" />
      <div class="p5-palm-stack">
        <div class="p5-palm-cursor" aria-hidden="true">
          <div class="p5-cur-cyan"></div>
          <div class="p5-cur-red"></div>
        </div>
        ${PALM_COMMANDS.map((cmd) => `
          <button type="button" class="p5-palm-btn ${cmd.idx === 0 ? 'is-selected' : ''}" data-p5-idx="${cmd.idx}" data-p5-cmd="${cmd.tab}">
            <span class="p5-ransom-word">${cmd.word}</span>
            <span class="p5-palm-cn">${cmd.cn}</span>
          </button>
        `).join('')}
      </div>
      <div class="p5-cmd-subpill">${PALM_COMMANDS[0].desc}</div>
      <button type="button" class="p5-wrist-counter" title="点击播放 / 暂停当前曲目">
        <span class="p5-wrist-sym">♪</span>
        <span class="p5-wrist-txt">STANDBY</span>
      </button>
    </div>
    <canvas class="p5-only p5-tr-cvs" width="960" height="540" aria-hidden="true"></canvas>
    <div class="p5-only p5-keybar">
      <button type="button" class="p5-keybtn p5-cut-navbtn" data-p5-nav="back" data-p5-tip="返回主菜单 [C]" title="返回主菜单 [C]" aria-label="返回主菜单">
        <svg class="p5-kb-ico" viewBox="0 0 24 20" aria-hidden="true">
          <path d="M10.5 2.2 L2.2 9.4 L10.5 16.6 L10.5 11.8 L17.6 11.8 C19.4 11.8 20.6 13.0 20.6 15.4 L20.6 17.6 L22.8 17.6 L22.8 14.4 C22.8 10.2 20.4 7.4 16.4 7.4 L10.5 7.4 Z" fill="currentColor" />
        </svg>
        <span class="p5-kb-tag">MENU</span>
      </button>
      <button type="button" class="p5-keybtn p5-cut-navbtn is-cover" data-p5-nav="start" data-p5-tip="返回封面画报" title="返回封面画报" aria-label="返回封面画报">
        <svg class="p5-kb-ico" viewBox="0 0 22 22" aria-hidden="true">
          <polygon points="11,1 13.6,8.2 21,11 13.6,13.8 11,21 8.4,13.8 1,11 8.4,8.2" fill="currentColor" />
        </svg>
        <span class="p5-kb-tag">COVER</span>
      </button>
    </div>
  `;
  panel.insertAdjacentHTML('afterbegin', stageHtml);

  const mobileSnsHtml = `
    <div class="p5-only p5m-only p5m-sns-backdrop" aria-hidden="true">
      <i class="p5m-sakura s1"></i>
      <i class="p5m-sakura s2"></i>
      <i class="p5m-sakura s3"></i>
      <svg class="p5m-zig-bg" viewBox="0 0 360 720" preserveAspectRatio="none">
        <polyline points="42,58 64,142 36,232 66,324 38,418 62,512 40,614" fill="none" stroke="#060609" stroke-width="12" stroke-linejoin="miter" />
      </svg>
    </div>

    <div class="p5-only p5m-only p5m-topbar">
      <button type="button" class="p5m-sns-brand" data-p5m-act="brand" title="返回 SNS 怪盗主群 / 锁屏">
        <img class="p5m-sns-logo-img" alt="SNS" draggable="false" />
      </button>
      <div class="p5m-top-chan" data-p5m="chan-badge">怪盗全员 (19)</div>
      <div class="p5m-top-actions">
        <button type="button" class="p5m-tbtn is-lrc" data-p5m-act="lrc-mode" title="切换 SNS 对话歌词 / 全篇聊天记录">
          <span data-p5m="lrc-mode-txt">✦ 全屏词</span>
        </button>
        <button type="button" class="p5m-tbtn" data-p5m-act="nav-back" data-p5m="back-btn">锁屏</button>
        <button type="button" class="p5m-tbtn is-close" data-p5m-act="close" title="收起为怪盗预告信悬浮窗" aria-label="关闭面板">✕</button>
      </div>
    </div>

    <!-- MOBILE SCENE: START (Lockscreen Group Alert with Multi-Character Cascade) -->
    <div class="p5-only p5m-only p5m-scene-start">
      <div class="p5m-lock-stream">
        <div class="p5m-lock-row">
          <span class="p5m-av sw-y is-lg"><img class="p5m-trio-img" alt="怪盗团群聊" draggable="false" /></span>
          <div class="p5m-bub">
            <div class="p5m-bub-hd"><span>PHANTOM THIEVES · 全员群 (19)</span><b class="p5m-new-tag">NEW 99+</b></div>
            <div class="p5m-bub-tx">怪盗团 10 人与卢布朗、天鹅绒等 9 位协力者已全员接入通讯！</div>
          </div>
        </div>

        <div class="p5m-lock-row">
          ${renderSnsAv(2)}
          <div class="p5m-bub">
            <div class="p5m-bub-hd"><span>SKULL · 坂本龙司</span><span>PANTHER · 杏</span></div>
            <div class="p5m-bub-tx">「喂莲！音响和殿堂路线全搞定了，今天先放哪首曲子？！」</div>
          </div>
          ${renderSnsAv(3, 'is-sm')}
        </div>

        <div class="p5m-lock-row">
          ${renderSnsAv(6)}
          <div class="p5m-bub">
            <div class="p5m-bub-hd"><span>NAVI · 佐仓双叶</span><span>FOX · 祐介</span></div>
            <div class="p5m-bub-tx">「曲库雷达、世界书词轨和天鹅绒接口同步完毕，随时可以潜入！」</div>
          </div>
          ${renderSnsAv(4, 'is-sm')}
        </div>

        <div class="p5m-lock-row">
          ${renderSnsAv(9)}
          <div class="p5m-bub">
            <div class="p5m-bub-hd"><span>VIOLET · 芳泽霞</span><span>CROW · 明智</span></div>
            <div class="p5m-bub-tx">「前辈，12 套换肤装束与战术监听也都准备妥当了！」</div>
          </div>
          ${renderSnsAv(8, 'is-sm')}
        </div>

        <div class="p5m-lock-row is-me">
          ${renderSnsAv(0)}
          <div class="p5m-bub is-white">
            <div class="p5m-bub-hd"><span>JOKER · 雨宫莲</span><span data-p5m="lock-state">STANDBY</span></div>
            <div class="p5m-bub-tx" data-p5m="lock-song">♪ 等待导入音频或从曲库选歌</div>
          </div>
        </div>
      </div>

      <div class="p5m-lock-foot">
        <div class="p5m-lock-mini-cast" aria-hidden="true">
          ${[1, 5, 7, 10, 11, 12, 13, 14, 15, 16, 17, 18].map((idx) => renderSnsAv(idx, 'is-xs')).join('')}
        </div>
        <button type="button" class="p5m-unlock-btn" data-p5m-act="unlock">✦ 解锁 SNS · 进入怪盗全员终端</button>
      </div>
    </div>

    <!-- MOBILE SCENE: MAIN (19-Character Roster + Live DM + 5 Multi-Member Channels + Joker Quick Dock) -->
    <div class="p5-only p5m-only p5m-scene-main">
      <div class="p5m-roster-box">
        <div class="p5m-roster-rail-wrap">
          <button type="button" class="p5m-rscroll-btn" data-p5m-rscroll="-1" aria-label="向左滑动角色">‹</button>
          <div class="p5m-roster-rail" data-p5m="roster-rail">
            ${SNS_ROSTER_INDICES.map((cIdx) => {
              const c = SNS_CAST[cIdx];
              return `<button type="button" class="p5m-rchip ${cIdx === 0 ? 'is-on' : ''}" data-p5m-char="${cIdx}">
                ${renderSnsAv(cIdx, 'is-sm')}
                <span class="p5m-rchip-name">${c.cn}</span>
              </button>`;
            }).join('')}
          </div>
          <button type="button" class="p5m-rscroll-btn" data-p5m-rscroll="1" aria-label="向右滑动角色">›</button>
        </div>

        <div class="p5m-dm-bar">
          <div class="p5m-dm-av" data-p5m="dm-av">${renderSnsAv(0, 'is-sm')}</div>
          <div class="p5m-dm-body">
            <div class="p5m-dm-who" data-p5m="dm-who">JOKER · 雨宫莲 <small>在线 19/19</small></div>
            <div class="p5m-dm-line" data-p5m="dm-line">目标的心之音轨已锁定，准备同步潜入。</div>
          </div>
          <button type="button" class="p5m-dm-go" data-p5m-act="dm-go" data-p5m="dm-go">去舞台 ▸</button>
        </div>
      </div>

      <div class="p5m-chan-list">
        ${SNS_MAIN_CHANNELS.map((ch, i) => `
          <button type="button" class="p5m-chan-row ${i === 0 ? 'is-sel' : ''}" data-p5m-chan="${ch.tab}" data-p5m-cidx="${i}">
            ${renderSnsAv(ch.host)}
            <span class="p5m-bub p5m-chan-bub">
              <span class="p5m-bub-hd">
                <span>${ch.no} // ${SNS_CAST[ch.host].code} · ${SNS_CAST[ch.host].cn}</span>
                <span class="p5m-co-strip">${ch.co.map((ci) => renderSnsAv(ci, 'is-xs')).join('')}</span>
              </span>
              <span class="p5m-chan-title">${ch.title}</span>
              <span class="p5m-chan-desc">${ch.desc}</span>
            </span>
          </button>
        `).join('')}
      </div>

      <div class="p5m-white-dock">
        <div class="p5m-wd-row1">
          <div class="p5m-wd-songwrap">
            ${renderSnsAv(0, 'is-xs')}
            <span class="p5m-wd-song" data-p5m="main-song">未导入音频</span>
          </div>
          <span class="p5m-wd-time" data-p5m="main-time">00:00 / 00:00</span>
        </div>
        <div class="p5m-wd-prog" data-p5m-seek="1" title="点击跳转进度">
          <div class="p5m-wd-fill" data-p5m="main-prog"></div>
        </div>
        <div class="p5m-wd-btns">
          <button type="button" class="p5m-wbtn is-pri" data-p5m-act="play" data-p5m="main-play">▶ 导入 / 播放</button>
          <button type="button" class="p5m-wbtn" data-p5m-chan="player">进群看词 ▸</button>
          <button type="button" class="p5m-wbtn" data-p5m-chan="library">曲库</button>
        </div>
      </div>
    </div>

    <!-- MOBILE SCENE: PLAYER OVERLAY (19-Member Rotating SNS Karaoke Chat + Master White Dock) -->
    <div class="p5-only p5m-only p5m-player-ui">
      <div class="p5m-cast-bar">
        <button type="button" class="p5m-cast-mode-btn" data-p5m-act="toggle-cast-picker" data-p5m="cast-mode-lbl">
          ✦ 群聊轮唱：全员 19 人 ▾
        </button>
        <span class="p5m-sync-chip" data-p5m="valve-chip">聚焦聆听</span>
      </div>

      <div class="p5m-cast-picker" data-p5m="cast-picker" hidden>
        <button type="button" class="p5m-cp-all is-on" data-p5m-pin="-1">全员19人轮唱</button>
        ${SNS_ROSTER_INDICES.map((cIdx) => `
          <button type="button" class="p5m-cp-av" data-p5m-pin="${cIdx}" title="指定 ${SNS_CAST[cIdx].cn} 主讲">
            ${renderSnsAv(cIdx, 'is-xs')}
            <span>${SNS_CAST[cIdx].cn.slice(0, 3)}</span>
          </button>
        `).join('')}
      </div>

      <div class="p5m-chat-kar" data-p5m="chat-kar">
        <button type="button" class="p5m-krow is-prev" data-p5m="k-prev-row" title="点击跳回上一句">
          <span data-p5m="k-prev-av">${renderSnsAv(4, 'is-sm')}</span>
          <span class="p5m-bub">
            <span class="p5m-bub-hd"><span data-p5m="k-prev-who">FOX · 喜多川祐介</span><span>PREV ◁</span></span>
            <span class="p5m-bub-tx" data-p5m="k-prev-txt">等待载入上一句词轨...</span>
          </span>
        </button>

        <div class="p5m-krow is-cur" data-p5m="k-cur-row">
          <span data-p5m="k-cur-av">${renderSnsAv(1)}</span>
          <div class="p5m-bub is-white">
            <div class="p5m-bub-hd">
              <span data-p5m="k-cur-who">MONA · 摩尔加纳</span>
              <span data-p5m="k-cur-seg">STAGE // STANDBY</span>
            </div>
            <div class="p5m-k-hero-line" data-p5m="k-cur-txt">♪ 在下方导入音频或从曲库选歌</div>
            <div class="p5m-k-mini-rail"><div class="p5m-k-mini-fill" data-p5m="k-cur-fill"></div></div>
          </div>
        </div>

        <button type="button" class="p5m-krow is-next is-me" data-p5m="k-next-row" title="点击跳至下一句">
          <span data-p5m="k-next-av">${renderSnsAv(8, 'is-sm')}</span>
          <span class="p5m-bub">
            <span class="p5m-bub-hd"><span data-p5m="k-next-who">CROW · 明智吾郎</span><span>NEXT ▷</span></span>
            <span class="p5m-bub-tx" data-p5m="k-next-txt">右上角可切换「全屏词」浏览整首聊天记录</span>
          </span>
        </button>

        <div class="p5m-navi-pill">
          ${renderSnsAv(6, 'is-xs')}
          <span class="p5m-navi-txt" data-p5m="k-mood-txt">NAVI 导航就绪 · 支持全格式音频与世界书同步</span>
        </div>
      </div>

      <div class="p5m-white-dock p5m-master-dock">
        <div class="p5m-md-head">
          <button type="button" class="p5m-md-covbtn" data-p5m-act="cover" title="点击更换单曲封面">
            <img class="p5m-md-covimg" data-p5m="cov-img" alt="Cover" draggable="false" />
          </button>
          <div class="p5m-md-meta">
            <div class="p5m-md-title" data-p5m-act="edit-title" data-p5m="song-title" title="点击编辑曲名">未导入音频</div>
            <div class="p5m-md-sub" data-p5m="song-sub">独立新歌 · 人声歌曲</div>
          </div>
          <span class="p5m-wd-time" data-p5m="play-time">00:00 / 00:00</span>
        </div>

        <div class="p5m-wd-prog is-tall" data-p5m-seek="1" title="点击或拖动跳转播放进度">
          <div class="p5m-wd-fill" data-p5m="play-prog"></div>
        </div>

        <div class="p5m-md-ctrl">
          <button type="button" class="p5m-wbtn is-ico" data-p5m-act="back10" title="后退10秒">-10s</button>
          <button type="button" class="p5m-wbtn is-pri is-flex" data-p5m-act="play" data-p5m="play-btn">▶ 导入音频</button>
          <button type="button" class="p5m-wbtn is-ico" data-p5m-act="fwd10" title="前进10秒">+10s</button>
          <button type="button" class="p5m-wbtn" data-p5m-act="valve" data-p5m="valve-btn">聚焦</button>
          <button type="button" class="p5m-wbtn" data-p5m-act="tools" data-p5m="tools-btn">装填▾</button>
        </div>

        <div class="p5m-tools-drawer" data-p5m="tools-drawer" hidden>
          <div class="p5m-td-grid">
            <button type="button" class="p5m-tchip" data-p5m-tool="pick">↑导入音频</button>
            <button type="button" class="p5m-tchip is-red" data-p5m-tool="analyze">✦解析词轴</button>
            <button type="button" class="p5m-tchip" data-p5m-tool="reanalyze">↻重跑</button>
            <button type="button" class="p5m-tchip" data-p5m-tool="bindlib">▤解析库</button>
            <button type="button" class="p5m-tchip" data-p5m-tool="inst" data-p5m="inst-chip">纯音:关</button>
            <button type="button" class="p5m-tchip" data-p5m-tool="autopause" data-p5m="stop-chip">段末停:关</button>
          </div>
          <div class="p5m-vol-row">
            <button type="button" class="p5m-tchip" data-p5m-tool="mute" data-p5m="vol-lbl">音量 85%</button>
            <div class="p5m-vol-rail" data-p5m="vol-rail">
              <div class="p5m-vol-fill" data-p5m="vol-fill"></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- MOBILE BOTTOM 5-CHANNEL QUICK NAV (Visible on Library / Lore / Sub-API) -->
    <div class="p5-only p5m-only p5m-sub-nav">
      <button type="button" class="p5m-snav-btn" data-p5m-chan="player">${renderSnsAv(1, 'is-xs')}<span>舞台</span></button>
      <button type="button" class="p5m-snav-btn" data-p5m-chan="library">${renderSnsAv(6, 'is-xs')}<span>曲库</span></button>
      <button type="button" class="p5m-snav-btn" data-p5m-chan="lore">${renderSnsAv(4, 'is-xs')}<span>世界书</span></button>
      <button type="button" class="p5m-snav-btn" data-p5m-chan="settings">${renderSnsAv(5, 'is-xs')}<span>副API</span></button>
      <button type="button" class="p5m-snav-btn" data-p5m-chan="skins">${renderSnsAv(9, 'is-xs')}<span>换肤</span></button>
    </div>
  `;
  panel.insertAdjacentHTML('afterbegin', mobileSnsHtml);


  // Mount Top-Right Lyric Form Toggle (弹道斜切 <-> 全屏歌词) & Frameless Ballistic Slash Karaoke Stage inside Player pane
  const playerPane = panel.querySelector('.st-music-sounddeck-pane[data-pane="player"]');
  if (playerPane) {
    playerPane.insertAdjacentHTML(
      'beforeend',
      `<div class="p5-only p5-equip-sash" data-p5-sash="root">
        <svg class="p5-edge-blade-svg" viewBox="0 0 1920 1080" preserveAspectRatio="none" aria-hidden="true">
          <line data-p5-sash="blade-glow" x1="1265.5" y1="0" x2="1265.5" y2="0" stroke="#dc0618" stroke-width="14" stroke-linecap="butt" opacity="0.88" />
          <line data-p5-sash="blade-core" x1="1265.5" y1="0" x2="1265.5" y2="0" stroke="#16e2ff" stroke-width="5.5" stroke-linecap="butt" />
          <g data-p5-sash="blade-spark" transform="translate(1265.5, 0)">
            <polygon points="0,-19 5.2,-5.2 19,0 5.2,5.2 0,19 -5.2,5.2 -19,0 -5.2,-5.2" fill="#f6f6f4" stroke="#050507" stroke-width="3.2" />
            <circle cx="0" cy="0" r="3.4" fill="#16e2ff" />
          </g>
        </svg>
        <div class="p5-blade-hit" data-p5-sash="blade-hit" title="点击或拖动斜刃跳转播放进度"></div>
        <div class="p5-blade-time" data-p5-sash="blade-time">00:00 / 00:00</div>

        <div class="p5-sash-hero">
          <button type="button" class="p5-sash-art-btn" data-p5-sash="cover-btn" title="点击自定义更换封面图">
            <span class="p5-sash-art-cyan" aria-hidden="true"></span>
            <span class="p5-sash-art-red" aria-hidden="true"></span>
            <span class="p5-sash-art-frame">
              <img class="p5-sash-art-img" data-p5-sash="cover-img" alt="Cover" draggable="false" />
              <span class="p5-sash-art-tip">换封面</span>
            </span>
          </button>
          <div class="p5-sash-meta">
            <span class="p5-sash-kicker" data-p5-sash="kicker">LEADER // TRACK</span>
            <div class="p5-sash-title" data-p5-sash="song-title" title="点击查看或编辑曲名">未导入音频</div>
            <div class="p5-sash-sub" data-p5-sash="song-sub">独立新歌 · 等待导入音频</div>
          </div>
        </div>

        <div class="p5-sash-row is-active" data-sash-idx="0">
          <div class="p5-sash-shard-bg" aria-hidden="true"></div>
          <div class="p5-sash-row-inner">
            <span class="p5-sash-main" data-p5-sash="play-txt">▶ 导入音频</span>
            <span class="p5-sash-subact">
              <button type="button" class="p5-sash-mini-btn" data-p5-sash="back10" title="后退 10 秒">◀-10s</button>
              <i>·</i>
              <button type="button" class="p5-sash-mini-btn" data-p5-sash="fwd10" title="前进 10 秒">+10s▶</button>
            </span>
          </div>
        </div>

        <div class="p5-sash-row" data-sash-idx="1" title="点击循环切换主 API 注入阀门 (静默 / 底噪 / 聚焦 / 全曲)">
          <div class="p5-sash-shard-bg" aria-hidden="true"></div>
          <div class="p5-sash-row-inner">
            <span class="p5-sash-main" data-p5-sash="mode-txt">注入阀门 · 聚焦</span>
            <span class="p5-sash-subact" data-p5-sash="seg-txt">未解析 ▸</span>
          </div>
        </div>

        <div class="p5-sash-row" data-sash-idx="2" title="点击展开或收起音频导入、时间轴解析与曲库入口">
          <div class="p5-sash-shard-bg" aria-hidden="true"></div>
          <div class="p5-sash-row-inner">
            <span class="p5-sash-main" data-p5-sash="tools-txt">音律装填 · 解析</span>
            <span class="p5-sash-subact" data-p5-sash="tools-sub">导入/库 ▾</span>
          </div>
        </div>

        <div class="p5-sash-row" data-sash-idx="3" title="左右拖动或滚轮调节音量 · 点击右侧切换段末自动暂停">
          <div class="p5-sash-shard-bg" aria-hidden="true"></div>
          <div class="p5-sash-row-inner">
            <span class="p5-sash-main" data-p5-sash="vol-txt">监听音量 · 85%</span>
            <span class="p5-sash-subact">
              <button type="button" class="p5-sash-mini-btn" data-p5-sash="autopause" title="播完当前段自动暂停">段末停:关</button>
            </span>
          </div>
          <div class="p5-sash-vol-bar" aria-hidden="true"><div class="p5-sash-vol-fill" data-p5-sash="vol-fill"></div></div>
        </div>

        <div class="p5-sash-substrip" data-p5-sash="substrip" hidden>
          <button type="button" data-p5-sash-act="pick" title="导入本地全格式音频">↑导入</button>
          <i>/</i>
          <button type="button" class="is-accent" data-p5-sash-act="analyze" title="调用副 API 解析时间轴">✦解析</button>
          <i>/</i>
          <button type="button" data-p5-sash-act="reanalyze" title="忽略缓存重新解析">↻重跑</button>
          <i>/</i>
          <button type="button" data-p5-sash-act="bindlib" title="打开解析库 / 绑定已有解析">▤曲库</button>
          <i>/</i>
          <button type="button" data-p5-sash-act="inst" data-p5-sash="inst-btn" title="切换纯音乐 / 器乐模式">纯音:关</button>
        </div>
      </div>
      <div class="p5-only p5-lrc-topbar">
        <span class="p5-lrc-sync-badge"><b data-p5-lrc="sync-badge">聚焦聆听</b></span>
        <button type="button" class="p5-lrc-mode-btn" data-p5-lrc="toggle-mode" title="点击切换歌词形式：弹道斜切逐句卡拉OK / 铺满右侧武器区全屏歌词">
          <span class="p5-lmb-ico" aria-hidden="true">✦</span>
          <span class="p5-lmb-txt" data-p5-lrc="mode-txt">全屏歌词</span>
        </button>
      </div>
      <div class="p5-only p5-ballistic-stage" data-p5-lrc="stage">
        <div class="p5-bs-inner">
          <div class="p5-bs-prev" data-p5-lrc="prev" title="点击跳回上一句"></div>
          <div class="p5-bs-hero" data-p5-lrc="hero">
            <div class="p5-bs-kicker" data-p5-lrc="kicker">STAGE // STANDBY</div>
            <div class="p5-bs-line-wrap" data-p5-lrc="line-wrap">
              <div class="p5-bs-line p5-bs-base" data-p5-lrc="line-base">♪ 等待载入音律 <span class="p5-bs-ransom">就绪待命</span></div>
              <div class="p5-bs-line p5-bs-fill" data-p5-lrc="line-fill" aria-hidden="true">♪ 等待载入音律 <span class="p5-bs-ransom">就绪待命</span></div>
            </div>
            <div class="p5-bs-trace-row">
              <div class="p5-bs-trace-rail">
                <div class="p5-bs-trace-fill" data-p5-lrc="trace-fill"></div>
                <svg class="p5-bs-trace-spark" viewBox="0 0 24 24" aria-hidden="true">
                  <polygon points="12,0 14.8,9.2 24,12 14.8,14.8 12,24 9.2,14.8 0,12 9.2,9.2" fill="#16e2ff" stroke="#050507" stroke-width="1.8"/>
                </svg>
              </div>
              <span class="p5-bs-cue-tag" data-p5-lrc="cue-tag">在左侧黑带导入音频或从曲库载入</span>
            </div>
          </div>
          <div class="p5-bs-next-row">
            <div class="p5-bs-next" data-p5-lrc="next" title="点击跳至下一句"><span class="p5-bs-diamond">◆</span>右上角可一键切换为全屏歌词列表</div>
            <div class="p5-bs-lock" data-p5-lrc="lock" hidden></div>
          </div>
        </div>
      </div>`
    );
  }

  // Mount 1:1 B1.jpg ITEM right-panel rows, 2-line description & [Q] ● ○ [E] pager inside Library pane
  const libPane = panel.querySelector('.st-music-sounddeck-pane[data-pane="library"]');
  if (libPane) {
    libPane.insertAdjacentHTML(
      'beforeend',
      `<div class="p5-only p5-lib-deck">
        <div class="p5-item-list" role="list">
          <div class="p5-item-row is-focused" data-p5-row="0" role="listitem">
            <span class="p5-item-tag"><i>PLAY</i></span>
            <span class="p5-item-main" data-p5-lib="play-label">载入曲目 · 暂无曲目</span>
            <span class="p5-item-pill" data-p5-lib="play-pill">▶ 载入</span>
          </div>
          <div class="p5-item-row" data-p5-row="1" role="listitem">
            <span class="p5-item-tag"><i>FIND</i></span>
            <span class="p5-item-main p5-item-input-wrap">
              <input type="text" class="p5-ir-input" data-p5-lib="search" placeholder="搜索曲名 / 歌手 / 歌词..." autocomplete="off" />
            </span>
            <button type="button" class="p5-item-pill p5-pill-btn" data-p5-lib="search-pill" title="点击清空搜索">× 0</button>
          </div>
          <div class="p5-item-row" data-p5-row="2" role="listitem">
            <span class="p5-item-tag"><i>ART</i></span>
            <span class="p5-item-main p5-item-select-wrap">
              <span class="p5-ir-select-txt" data-p5-lib="artist-label">歌手筛选 · 全部歌手</span>
              <select class="p5-ir-select" data-p5-lib="artist-select" aria-label="按歌手筛选"></select>
            </span>
            <span class="p5-item-pill" data-p5-lib="artist-pill">ALL</span>
          </div>
          <div class="p5-item-row" data-p5-row="3" role="listitem">
            <span class="p5-item-tag"><i>TYPE</i></span>
            <span class="p5-item-main" data-p5-lib="type-label">曲目类型 · 全部类型</span>
            <span class="p5-item-pill" data-p5-lib="type-pill">ALL</span>
          </div>
          <div class="p5-item-row" data-p5-row="4" role="listitem">
            <span class="p5-item-tag"><i>SORT</i></span>
            <span class="p5-item-main" data-p5-lib="sort-label">列表排序 · 最近更新</span>
            <span class="p5-item-pill" data-p5-lib="sort-pill">NEW</span>
          </div>
          <div class="p5-item-row" data-p5-row="5" role="listitem">
            <span class="p5-item-tag"><i>SAVE</i></span>
            <span class="p5-item-main" data-p5-lib="cache-label">保存模式：歌曲+解析</span>
            <span class="p5-item-pill" data-p5-lib="cache-pill">FULL</span>
          </div>
          <div class="p5-item-row" data-p5-row="6" role="listitem">
            <span class="p5-item-tag"><i>JSON</i></span>
            <span class="p5-item-main p5-item-chips">
              <span class="p5-chips-prefix">解析备份</span>
              <button type="button" class="p5-ir-chip" data-p5-act="export">导出</button>
              <button type="button" class="p5-ir-chip" data-p5-act="import">导入</button>
              <button type="button" class="p5-ir-chip" data-p5-act="clear-audio">清音频</button>
            </span>
            <button type="button" class="p5-item-pill p5-pill-btn" data-p5-act="refresh" title="刷新曲库">刷新</button>
          </div>
          <div class="p5-item-row" data-p5-row="7" role="listitem">
            <span class="p5-item-tag"><i>EDIT</i></span>
            <span class="p5-item-main p5-item-chips">
              <span class="p5-chips-prefix">单曲操作</span>
              <button type="button" class="p5-ir-chip" data-p5-track-act="bind">绑定</button>
              <button type="button" class="p5-ir-chip" data-p5-track-act="del-audio">删音频</button>
              <button type="button" class="p5-ir-chip is-danger" data-p5-track-act="del">删除</button>
            </span>
            <span class="p5-item-pill" data-p5-lib="sel-pill">--</span>
          </div>
        </div>

        <div class="p5-lib-desc-box">
          <div class="p5-lib-quota-row">
            <span class="p5-lib-quota-txt" data-p5-lib="quota-txt">已存解析结果：计算中...</span>
            <span class="p5-lib-quota-meter"><i data-p5-lib="quota-fill"></i></span>
          </div>
          <div class="p5-lib-hint-txt" data-p5-lib="hint-txt">单击左侧槽位选歌，双击曲目载入播放，Q / E 翻页</div>
        </div>

        <button type="button" class="p5-lib-keycap p5-lib-q" data-p5-page="prev" title="上一页 [Q]" aria-label="上一页"></button>
        <div class="p5-lib-dots" data-p5-lib="dots"></div>
        <button type="button" class="p5-lib-keycap p5-lib-e" data-p5-page="next" title="下一页 [E]" aria-label="下一页"></button>
      </div>`
    );
  }

  const lorePane = panel.querySelector('.st-music-sounddeck-pane[data-pane="lore"]');
  if (lorePane) {
    lorePane.insertAdjacentHTML(
      'afterbegin',
      `<button type="button" class="p5-only p5-lore-tab is-active" data-p5-lore-btn="wb" title="切换到世界书绑定 [Q]">世界书绑定</button>
       <button type="button" class="p5-only p5-lore-tab" data-p5-lore-btn="prompt" title="切换到注入提示词 [E]">注入提示词</button>`
    );
  }

  // Mount 1:1 D5.PNG SKILL Sub-API UI:
  // - Upper-left (y < 47%): 3 individual white-bordered black P5 slot plaques (leaving y=48%..100% Joker's lower-left coat tail 衣角 100% uncovered!)
  // - Right black SKILL framed box: 6 compact borderless '** 迪亚 [ 3 SP ]'-style rows (sleek & compact, never a giant box!)
  const apiPane = panel.querySelector('.st-music-sounddeck-pane[data-pane="settings"]');
  if (apiPane) {
    apiPane.insertAdjacentHTML(
      'beforeend',
      `<div class="p5-only p5-api-deck">
        <div class="p5-api-left-slots">
          <div class="p5-api-slot is-lead" data-p5-api-slot="1">
            <span class="p5-as-num">01</span>
            <div class="p5-as-body">
              <div class="p5-as-hdr"><span class="p5-as-title">中转接口 Base URL</span><span class="p5-as-tag">RELAY</span></div>
              <input type="text" class="p5-as-input" data-p5-api="url" placeholder="https://your-relay.com/v1" autocomplete="off" />
            </div>
          </div>
          <div class="p5-api-slot" data-p5-api-slot="2">
            <span class="p5-as-num">02</span>
            <div class="p5-as-body">
              <div class="p5-as-hdr"><span class="p5-as-title">接口密钥 API Key</span><span class="p5-as-tag is-pink">KEY</span></div>
              <input type="password" class="p5-as-input" data-p5-api="key" placeholder="sk-..." autocomplete="off" />
            </div>
          </div>
          <div class="p5-api-slot" data-p5-api-slot="3">
            <span class="p5-as-num">03</span>
            <div class="p5-as-body">
              <div class="p5-as-actions">
                <button type="button" class="p5-as-btn is-primary" data-p5-api-act="connect">▶ 连接拉取</button>
                <button type="button" class="p5-as-btn" data-p5-api-act="save">保存配置</button>
              </div>
              <div class="p5-as-status" data-p5-api="status">填入地址与密钥后点击连接</div>
            </div>
          </div>
        </div>

        <div class="p5-api-skill-list" role="list">
          <div class="p5-skill-row is-focused" data-p5-srow="0" role="listitem">
            <span class="p5-sk-stars" aria-hidden="true"><svg class="p5-sk-star" viewBox="0 0 16 16"><polygon points="8,0.5 10.1,5.9 15.5,8 10.1,10.1 8,15.5 5.9,10.1 0.5,8 5.9,5.9" fill="currentColor"/></svg><svg class="p5-sk-star" viewBox="0 0 16 16"><polygon points="8,0.5 10.1,5.9 15.5,8 10.1,10.1 8,15.5 5.9,10.1 0.5,8 5.9,5.9" fill="currentColor"/></svg><svg class="p5-sk-star" viewBox="0 0 16 16"><polygon points="8,0.5 10.1,5.9 15.5,8 10.1,10.1 8,15.5 5.9,10.1 0.5,8 5.9,5.9" fill="currentColor"/></svg></span>
            <span class="p5-sk-main p5-sk-select-wrap">
              <span class="p5-sk-txt" data-p5-api="model-list-txt">可用模型 · 点击选择</span>
              <select class="p5-sk-select" data-p5-api="model-select" aria-label="选择可用模型"></select>
            </span>
            <span class="p5-sk-sp" data-p5-api="model-list-sp">0 项</span>
          </div>
          <div class="p5-skill-row" data-p5-srow="1" role="listitem">
            <span class="p5-sk-stars" aria-hidden="true"><svg class="p5-sk-star" viewBox="0 0 16 16"><polygon points="8,0.5 10.1,5.9 15.5,8 10.1,10.1 8,15.5 5.9,10.1 0.5,8 5.9,5.9" fill="currentColor"/></svg><svg class="p5-sk-star" viewBox="0 0 16 16"><polygon points="8,0.5 10.1,5.9 15.5,8 10.1,10.1 8,15.5 5.9,10.1 0.5,8 5.9,5.9" fill="currentColor"/></svg><svg class="p5-sk-star" viewBox="0 0 16 16"><polygon points="8,0.5 10.1,5.9 15.5,8 10.1,10.1 8,15.5 5.9,10.1 0.5,8 5.9,5.9" fill="currentColor"/></svg></span>
            <span class="p5-sk-main">
              <input type="text" class="p5-sk-input" data-p5-api="model" placeholder="选用模型名 (如 gemini-2.5-flash)" autocomplete="off" />
            </span>
            <span class="p5-sk-sp">MODEL</span>
          </div>
          <div class="p5-skill-row" data-p5-srow="2" role="listitem" title="点击切换音频载荷格式">
            <span class="p5-sk-stars" aria-hidden="true"><svg class="p5-sk-star" viewBox="0 0 16 16"><polygon points="8,0.5 10.1,5.9 15.5,8 10.1,10.1 8,15.5 5.9,10.1 0.5,8 5.9,5.9" fill="currentColor"/></svg><svg class="p5-sk-star" viewBox="0 0 16 16"><polygon points="8,0.5 10.1,5.9 15.5,8 10.1,10.1 8,15.5 5.9,10.1 0.5,8 5.9,5.9" fill="currentColor"/></svg></span>
            <span class="p5-sk-main"><span class="p5-sk-txt" data-p5-api="fmt-txt">载荷格式 · input_audio 标准流</span></span>
            <span class="p5-sk-sp" data-p5-api="fmt-sp">AUDIO</span>
          </div>
          <div class="p5-skill-row" data-p5-srow="3" role="listitem">
            <span class="p5-sk-stars" aria-hidden="true"><svg class="p5-sk-star" viewBox="0 0 16 16"><polygon points="8,0.5 10.1,5.9 15.5,8 10.1,10.1 8,15.5 5.9,10.1 0.5,8 5.9,5.9" fill="currentColor"/></svg><svg class="p5-sk-star" viewBox="0 0 16 16"><polygon points="8,0.5 10.1,5.9 15.5,8 10.1,10.1 8,15.5 5.9,10.1 0.5,8 5.9,5.9" fill="currentColor"/></svg></span>
            <span class="p5-sk-main p5-sk-depth-wrap">
              <span class="p5-sk-txt">提示词注入深度</span>
              <button type="button" class="p5-sk-step" data-p5-depth="-1" aria-label="减小深度">−</button>
              <button type="button" class="p5-sk-step" data-p5-depth="1" aria-label="增加深度">+</button>
            </span>
            <span class="p5-sk-sp" data-p5-api="depth-sp">@D 4</span>
          </div>
          <div class="p5-skill-row" data-p5-srow="4" role="listitem" title="点击切换是否触发世界书绿灯">
            <span class="p5-sk-stars" aria-hidden="true"><svg class="p5-sk-star" viewBox="0 0 16 16"><polygon points="8,0.5 10.1,5.9 15.5,8 10.1,10.1 8,15.5 5.9,10.1 0.5,8 5.9,5.9" fill="currentColor"/></svg></span>
            <span class="p5-sk-main"><span class="p5-sk-txt">允许注入触发世界书绿灯</span></span>
            <span class="p5-sk-sp" data-p5-api="scan-sp">OFF</span>
          </div>
          <div class="p5-skill-row" data-p5-srow="5" role="listitem" title="点击切换解析时是否同时缓存本地音频">
            <span class="p5-sk-stars" aria-hidden="true"><svg class="p5-sk-star" viewBox="0 0 16 16"><polygon points="8,0.5 10.1,5.9 15.5,8 10.1,10.1 8,15.5 5.9,10.1 0.5,8 5.9,5.9" fill="currentColor"/></svg></span>
            <span class="p5-sk-main"><span class="p5-sk-txt">保存解析时缓存音频文件</span></span>
            <span class="p5-sk-sp" data-p5-api="cache-sp">FULL</span>
          </div>
        </div>
      </div>`
    );
  }

  const fwRoot = toggleBtn.querySelector('.p5fw-shell');
  const fwActor = fwRoot.querySelector('.p5fw-actor');
  const fwEmblem = fwRoot.querySelector('.p5fw-emblem-img');
  const fwRansomHead = fwRoot.querySelector('.p5fw-ransom-head');
  const fwRansomLine = fwRoot.querySelector('.p5fw-ransom-line');
  const fwRTime = fwRoot.querySelector('.p5fw-rtime');
  const fwPlayBtn = fwRoot.querySelector('[data-p5fw-act="play"]');

  const subPlateImg = panel.querySelector('.p5-stage-root .p5-plate-img');
  const startImg = panel.querySelector('.p5-start-img');
  const startSpot = panel.querySelector('.p5-start-spot');
  const mainImg = panel.querySelector('.p5-main-img');
  const numPatchImg = panel.querySelector('.p5-num-patch');
  const palmStack = panel.querySelector('.p5-palm-stack');
  const palmCursor = panel.querySelector('.p5-palm-cursor');
  const palmBtns = Array.from(panel.querySelectorAll('.p5-palm-btn'));
  const cmdSubPill = panel.querySelector('.p5-cmd-subpill');
  const wristBtn = panel.querySelector('.p5-wrist-counter');
  const wristTxt = panel.querySelector('.p5-wrist-txt');
  const trCanvas = panel.querySelector('.p5-tr-cvs');
  const trCtx = trCanvas.getContext('2d');
  const backNavBtn = panel.querySelector('[data-p5-nav="back"]');
  const startNavBtn = panel.querySelector('[data-p5-nav="start"]');
  const loreTabBtns = Array.from(panel.querySelectorAll('[data-p5-lore-btn]'));

  // Library DOM references
  const libGrid = panel.querySelector('#st-music-sounddeck-lib-grid');
  const nativeSearch = panel.querySelector('#st-music-sounddeck-lib-search');
  const nativeArtist = panel.querySelector('#st-music-sounddeck-lib-artist');
  const nativeType = panel.querySelector('#st-music-sounddeck-lib-type');
  const nativeSort = panel.querySelector('#st-music-sounddeck-lib-sort');
  const nativeCacheBtn = panel.querySelector('#st-music-sounddeck-toggle-cache-mode');
  const nativeExportBtn = panel.querySelector('#st-music-sounddeck-lib-export');
  const nativeImportBtn = panel.querySelector('#st-music-sounddeck-lib-import');
  const nativeClearAudioBtn = panel.querySelector('#st-music-sounddeck-clear-audio');
  const nativeRefreshBtn = panel.querySelector('#st-music-sounddeck-lib-refresh');
  const nativeQuotaText = panel.querySelector('#st-music-sounddeck-quota-text');
  const nativeQuotaFill = panel.querySelector('#st-music-sounddeck-quota-fill');

  const p5ItemRows = Array.from(panel.querySelectorAll('.p5-item-row'));
  const p5PlayLabel = panel.querySelector('[data-p5-lib="play-label"]');
  const p5PlayPill = panel.querySelector('[data-p5-lib="play-pill"]');
  const p5SearchInput = panel.querySelector('[data-p5-lib="search"]');
  const p5SearchPill = panel.querySelector('[data-p5-lib="search-pill"]');
  const p5ArtistLabel = panel.querySelector('[data-p5-lib="artist-label"]');
  const p5ArtistSelect = panel.querySelector('[data-p5-lib="artist-select"]');
  const p5ArtistPill = panel.querySelector('[data-p5-lib="artist-pill"]');
  const p5TypeLabel = panel.querySelector('[data-p5-lib="type-label"]');
  const p5TypePill = panel.querySelector('[data-p5-lib="type-pill"]');
  const p5SortLabel = panel.querySelector('[data-p5-lib="sort-label"]');
  const p5SortPill = panel.querySelector('[data-p5-lib="sort-pill"]');
  const p5CacheLabel = panel.querySelector('[data-p5-lib="cache-label"]');
  const p5CachePill = panel.querySelector('[data-p5-lib="cache-pill"]');
  const p5SelPill = panel.querySelector('[data-p5-lib="sel-pill"]');
  const p5DelAudioChip = panel.querySelector('[data-p5-track-act="del-audio"]');
  const p5TrackChips = Array.from(panel.querySelectorAll('[data-p5-track-act]'));
  const p5QuotaTxt = panel.querySelector('[data-p5-lib="quota-txt"]');
  const p5QuotaFill = panel.querySelector('[data-p5-lib="quota-fill"]');
  const p5HintTxt = panel.querySelector('[data-p5-lib="hint-txt"]');
  const p5DotsBox = panel.querySelector('[data-p5-lib="dots"]');
  const p5PrevPageBtn = panel.querySelector('.p5-lib-q');
  const p5NextPageBtn = panel.querySelector('.p5-lib-e');

  let disposed = false;
  let assetsBooted = false;
  let selectedIdx = 0;
  let currentScene = 'start';
  let loreMode = 'wb';
  let flipping = false;
  let lastTapAt = 0;
  let lastFlipAt = 0;
  let singleTapTimer = 0;
  let trAnimId = 0;
  let trBusy = false;
  let lastFwTitleRaw = '';
  let lastFwCueKey = '';
  let fwActiveTileRanges = [];

  // Equip pre/post pose & Ballistic Karaoke state
  let equipPlaying = false;
  let lyricViewMode = 'ballistic'; // 'ballistic' | 'full'
  let ballisticRafId = 0;
  let ballisticCues = [];
  let ballisticNextLocked = null;
  let lastBallisticKey = '';
  let lastBallisticActiveIdx = -2;
  let lastSyncSnapshot = null;

  const p5SyncBadge = panel.querySelector('[data-p5-lrc="sync-badge"]');
  const p5ModeToggleBtn = panel.querySelector('[data-p5-lrc="toggle-mode"]');
  const p5ModeTxt = panel.querySelector('[data-p5-lrc="mode-txt"]');
  const p5BsPrev = panel.querySelector('[data-p5-lrc="prev"]');
  const p5BsHero = panel.querySelector('[data-p5-lrc="hero"]');
  const p5BsKicker = panel.querySelector('[data-p5-lrc="kicker"]');
  const p5BsLineWrap = panel.querySelector('[data-p5-lrc="line-wrap"]');
  const p5BsLineBase = panel.querySelector('[data-p5-lrc="line-base"]');
  const p5BsLineFill = panel.querySelector('[data-p5-lrc="line-fill"]');
  const p5BsCueTag = panel.querySelector('[data-p5-lrc="cue-tag"]');
  const p5BsNext = panel.querySelector('[data-p5-lrc="next"]');
  const p5BsLock = panel.querySelector('[data-p5-lrc="lock"]');
  const nativeHdrRight = panel.querySelector('#st-music-sounddeck-lyric-hdr-right');
  const nativeLyricScroll = panel.querySelector('#st-music-sounddeck-lyric-scroll');

  const getPlayerPlateName = () => (equipPlaying ? 'stage_play.webp' : 'stage.webp');
  const getPlayerPlateTag = () => (equipPlaying ? 'player_post' : 'player_pre');

  // Fix Cover ("start") & Palm Main Menu ("main") full-canvas dragging via native makeDraggable!
  const startSceneEl = panel.querySelector('.p5-scene-start');
  const mainSceneEl = panel.querySelector('.p5-scene-main');
  const startSceneDrag = (typeof makeDraggable === 'function' && startSceneEl)
    ? makeDraggable(panel, startSceneEl, 'panel', 'button, .p5-start-spot')
    : null;
  const mainSceneDrag = (typeof makeDraggable === 'function' && mainSceneEl)
    ? makeDraggable(panel, mainSceneEl, 'panel', 'button, .p5-palm-btn, .p5-wrist-counter')
    : null;

  // Concept 02 Sash & Right-Edge Diagonal Laser Progress Blade references
  const sashRoot = panel.querySelector('[data-p5-sash="root"]');
  const bladeGlow = panel.querySelector('[data-p5-sash="blade-glow"]');
  const bladeCore = panel.querySelector('[data-p5-sash="blade-core"]');
  const bladeSpark = panel.querySelector('[data-p5-sash="blade-spark"]');
  const bladeHit = panel.querySelector('[data-p5-sash="blade-hit"]');
  const bladeTime = panel.querySelector('[data-p5-sash="blade-time"]');
  const sashCoverBtn = panel.querySelector('[data-p5-sash="cover-btn"]');
  const sashCoverImg = panel.querySelector('[data-p5-sash="cover-img"]');
  const sashKicker = panel.querySelector('[data-p5-sash="kicker"]');
  const sashSongTitle = panel.querySelector('[data-p5-sash="song-title"]');
  const sashSongSub = panel.querySelector('[data-p5-sash="song-sub"]');
  const sashRows = Array.from(panel.querySelectorAll('.p5-sash-row'));
  const sashPlayTxt = panel.querySelector('[data-p5-sash="play-txt"]');
  const sashBack10Btn = panel.querySelector('[data-p5-sash="back10"]');
  const sashFwd10Btn = panel.querySelector('[data-p5-sash="fwd10"]');
  const sashModeTxt = panel.querySelector('[data-p5-sash="mode-txt"]');
  const sashSegTxt = panel.querySelector('[data-p5-sash="seg-txt"]');
  const sashToolsTxt = panel.querySelector('[data-p5-sash="tools-txt"]');
  const sashToolsSub = panel.querySelector('[data-p5-sash="tools-sub"]');
  const sashVolTxt = panel.querySelector('[data-p5-sash="vol-txt"]');
  const sashVolFill = panel.querySelector('[data-p5-sash="vol-fill"]');
  const sashAutopauseBtn = panel.querySelector('[data-p5-sash="autopause"]');
  const sashSubstrip = panel.querySelector('[data-p5-sash="substrip"]');
  const sashInstBtn = panel.querySelector('[data-p5-sash="inst-btn"]');

  // Native left-col player targets
  const nativeDropzone = panel.querySelector('#st-music-sounddeck-dropzone');
  const nativeArtBox = panel.querySelector('#st-music-sounddeck-art-box');
  const nativeSongName = panel.querySelector('#st-music-sounddeck-song-name');
  const nativeBadgeWb = panel.querySelector('#st-music-sounddeck-badge-wb');
  const nativeBadgeType = panel.querySelector('#st-music-sounddeck-badge-type');
  const nativeSegCounter = panel.querySelector('#st-music-sounddeck-seg-counter');
  const nativePickBtn = panel.querySelector('#st-music-sounddeck-pick-btn');
  const nativeAnalyzeBtn = panel.querySelector('#st-music-sounddeck-analyze');
  const nativeReanalyzeBtn = panel.querySelector('#st-music-sounddeck-reanalyze');
  const nativeBindLibBtn = panel.querySelector('[data-al-bind]');
  const nativeInstBtn = panel.querySelector('#st-music-sounddeck-inst-btn');
  const nativeAutopauseBtn = panel.querySelector('#st-music-sounddeck-autopause-btn');
  const nativeMuteBtn = panel.querySelector('#st-music-sounddeck-mute-btn');
  const nativeVolReadout = panel.querySelector('#st-music-sounddeck-vol-readout');

  let sashActiveRow = 0;
  let sashToolsOpen = false;
  const VALVE_ORDER = ['mute', 'ambient', 'focus', 'full'];
  const VALVE_SHORT = { mute: '静默', ambient: '底噪', focus: '聚焦', full: '全曲' };

  function setSashRowActive(idx) {
    sashActiveRow = idx;
    sashRows.forEach((r, i) => r.classList.toggle('is-active', i === sashActiveRow));
  }

  function updateEdgeLaserBlade(curSec, durSec) {
    if (!bladeGlow || !bladeCore || !bladeSpark || !bladeTime) return;
    // Exact 1080p endpoints of the white razor border on stage.webp (pre) vs stage_play.webp (post)!
    const x0 = equipPlaying ? 1149.0 : 1265.5;
    const y0 = 0.0;
    const x1 = equipPlaying ? 849.5 : 902.0;
    const y1 = equipPlaying ? 480.0 : 560.0;
    const ratio = durSec > 0 ? Math.min(1, Math.max(0, curSec / durSec)) : 0;
    const cx = x0 + (x1 - x0) * ratio;
    const cy = y0 + (y1 - y0) * ratio;

    const x0s = x0.toFixed(1);
    const y0s = y0.toFixed(1);
    const cxs = cx.toFixed(1);
    const cys = cy.toFixed(1);
    bladeGlow.setAttribute('x1', x0s);
    bladeGlow.setAttribute('y1', y0s);
    bladeGlow.setAttribute('x2', cxs);
    bladeGlow.setAttribute('y2', cys);
    bladeCore.setAttribute('x1', x0s);
    bladeCore.setAttribute('y1', y0s);
    bladeCore.setAttribute('x2', cxs);
    bladeCore.setAttribute('y2', cys);
    bladeSpark.setAttribute('transform', `translate(${cxs}, ${cys})`);

    const timeStr = `${formatTime(curSec)} / ${formatTime(durSec)}`;
    if (bladeTime.textContent !== timeStr) bladeTime.textContent = timeStr;
  }

  function syncEquipSashMirrors(s) {
    if (!sashRoot) return;
    const { playing, cur, dur, loaded, title, timeline, mode, coverUrl } = s;
    const nextCov = coverUrl || asset('cover.webp');
    if (sashCoverImg && sashCoverImg.getAttribute('data-src') !== nextCov) {
      sashCoverImg.setAttribute('data-src', nextCov);
      sashCoverImg.src = nextCov;
    }
    if (sashKicker) {
      const kTxt = playing ? 'ON AIR // TRACK' : 'LEADER // TRACK';
      if (sashKicker.textContent !== kTxt) sashKicker.textContent = kTxt;
    }
    const cleanSong = (loaded && title && title !== '未导入音频')
      ? title
      : (timeline?.song_title || (nativeSongName?.textContent?.trim()) || '未导入音频');
    if (sashSongTitle && sashSongTitle.textContent !== cleanSong) {
      sashSongTitle.textContent = cleanSong;
      sashSongTitle.title = cleanSong;
    }
    if (sashSongSub) {
      const wbTxt = (nativeBadgeWb?.textContent || '').trim() || '独立新歌';
      const tpTxt = (nativeBadgeType?.textContent || '').trim() || '人声歌曲';
      const shortWb = wbTxt.includes('无世界书') ? '无世界书' : wbTxt.replace(/^世界书[:：]\s*/, 'WB: ');
      const subLine = `${shortWb} · ${tpTxt.replace(/\s*·.*$/, '')}`;
      if (sashSongSub.textContent !== subLine) sashSongSub.textContent = subLine;
    }

    if (sashPlayTxt) {
      const pTxt = playing ? '❚❚ 播放中' : ((loaded || timeline) ? '▶ 已暂停' : '▶ 导入音频');
      if (sashPlayTxt.textContent !== pTxt) sashPlayTxt.textContent = pTxt;
    }
    if (sashModeTxt) {
      const mTxt = `注入阀门 · ${VALVE_SHORT[mode] || '聚焦'}`;
      if (sashModeTxt.textContent !== mTxt) sashModeTxt.textContent = mTxt;
    }
    if (sashSegTxt) {
      const segRaw = (nativeSegCounter?.textContent || '').trim() || '未解析';
      const sTxt = `${segRaw.replace(/^第\s*/, '').replace(/\s*段$/, '段')} ▸`;
      if (sashSegTxt.textContent !== sTxt) sashSegTxt.textContent = sTxt;
    }
    if (sashToolsTxt) {
      const analyzing = Boolean(nativeAnalyzeBtn?.disabled);
      const tTxt = analyzing ? '✦ 正在解析词轴...' : '音律装填 · 解析';
      if (sashToolsTxt.textContent !== tTxt) sashToolsTxt.textContent = tTxt;
    }
    if (sashToolsSub) {
      const tsTxt = sashToolsOpen ? '收起 ▴' : '导入/库 ▾';
      if (sashToolsSub.textContent !== tsTxt) sashToolsSub.textContent = tsTxt;
    }
    if (sashInstBtn && nativeInstBtn) {
      const rawInst = (nativeInstBtn.textContent || '').includes('开') ? '纯音:开' : '纯音:关';
      if (sashInstBtn.textContent !== rawInst) sashInstBtn.textContent = rawInst;
    }
    if (sashAutopauseBtn && nativeAutopauseBtn) {
      const rawStop = (nativeAutopauseBtn.textContent || '').includes('开') ? '段末停:开' : '段末停:关';
      if (sashAutopauseBtn.textContent !== rawStop) sashAutopauseBtn.textContent = rawStop;
    }
    if (sashVolTxt) {
      const vInfo = typeof getVolumeInfo === 'function' ? getVolumeInfo() : null;
      const pctNum = vInfo ? (vInfo.muted ? 0 : Math.round(vInfo.vol * 100)) : 85;
      const vLabel = (vInfo && vInfo.muted) || (nativeVolReadout?.textContent === 'MUTE')
        ? '监听音量 · 静音'
        : `监听音量 · ${pctNum}%`;
      if (sashVolTxt.textContent !== vLabel) sashVolTxt.textContent = vLabel;
      if (sashVolFill) sashVolFill.style.width = `${pctNum}%`;
    }

    updateEdgeLaserBlade(cur, dur);
  }

  // Library state
  let libSnap = {
    empty: true,
    noMatch: false,
    page: 1,
    totalPages: 1,
    filteredCount: 0,
    totalCount: 0,
    items: [],
    setPage: null,
  };
  let selectedLibHash = '';
  let focusedRightRow = 0;
  let hoveringRightRow = -1;
  let lastWheelFlipAt = 0;

  const trSheets = new Map();
  const numUrls = {
    '02': asset('num_02.webp'),
    '03': asset('num_03.webp'),
    '04': asset('num_04.webp'),
    '05': asset('num_05.webp'),
  };

  const isActive = () => !disposed && !signal.aborted && toggleBtn.dataset.theme === 'p5r';

  function clearSingleTapTimer() {
    if (singleTapTimer) {
      hostWin.clearTimeout(singleTapTimer);
      singleTapTimer = 0;
    }
  }

  function ensureAssetsLoaded() {
    if (assetsBooted || !isActive()) return;
    assetsBooted = true;
    fwEmblem.src = asset('emblem.webp');
    const snsLogoEl = panel.querySelector('.p5m-sns-logo-img');
    if (snsLogoEl) snsLogoEl.src = asset('sns_logo.webp');
    const snsTrioEl = panel.querySelector('.p5m-trio-img');
    if (snsTrioEl) snsTrioEl.src = asset('sns_trio.webp');
    if (p5mCovImg) p5mCovImg.src = state.coverUrl || state.coverDataUrl || asset('cover.webp');
    if (sashCoverImg) sashCoverImg.src = state.coverUrl || state.coverDataUrl || asset('cover.webp');
    startImg.src = asset('start.webp');
    mainImg.src = asset('main_01.webp');
    subPlateImg.src = asset(state.activeTab === 'player' ? getPlayerPlateName() : (SUB_PLATES[state.activeTab] || 'stage.webp'));

    const playPlatePreload = new Image();
    playPlatePreload.decoding = 'async';
    playPlatePreload.src = asset('stage_play.webp');

    for (const key of ['tr_open', 'tr_stage', 'tr_equip_play', 'tr_lib', 'tr_lore', 'tr_api']) {
      const img = new Image();
      img.decoding = 'async';
      img.src = asset(`${key}.webp`);
      trSheets.set(key, img);
    }
    for (const u of Object.values(numUrls)) {
      const img = new Image();
      img.src = u;
    }
  }

  // ============================================================================
  // 1:1 B1.JPG LIBRARY RIGHT-DECK & LEFT 8-SLOT CONTROLLER
  // ============================================================================
  function setRightRowFocus(rowIdx, fromHover = false) {
    focusedRightRow = Math.max(0, Math.min(7, rowIdx));
    if (fromHover) hoveringRightRow = focusedRightRow;
    p5ItemRows.forEach((row, i) => row.classList.toggle('is-focused', i === focusedRightRow));
    syncLibraryHintLine();
  }

  function syncLibraryHintLine() {
    if (!p5HintTxt) return;
    if (hoveringRightRow >= 0 && LIB_ROW_HINTS[hoveringRightRow]) {
      p5HintTxt.textContent = LIB_ROW_HINTS[hoveringRightRow];
      return;
    }
    if (libSnap.empty) {
      p5HintTxt.textContent = '曲库为空 · 导入音频解析或点击「导入」载入 JSON 备份';
      return;
    }
    if (libSnap.noMatch) {
      p5HintTxt.textContent = '未找到匹配曲目 · 点击搜索行右侧「清空」或切换筛选条件';
      return;
    }
    p5HintTxt.textContent = `第 ${libSnap.page} / ${libSnap.totalPages} 页（共 ${libSnap.filteredCount} 首）· 单击选歌，双击载入，Q / E 翻页`;
  }

  function syncLibraryNativeMirrors() {
    if (p5SearchInput && nativeSearch && hostDoc.activeElement !== p5SearchInput) {
      p5SearchInput.value = nativeSearch.value || '';
    }
    if (p5SearchPill) {
      const hasQuery = Boolean(nativeSearch && nativeSearch.value.trim());
      p5SearchPill.textContent = hasQuery ? '清空' : `× ${libSnap.filteredCount}`;
    }

    if (p5ArtistSelect && nativeArtist) {
      const sig = Array.from(nativeArtist.options).map((o) => `${o.value}:${o.textContent}`).join('|');
      if (p5ArtistSelect.getAttribute('data-sig') !== sig) {
        p5ArtistSelect.setAttribute('data-sig', sig);
        p5ArtistSelect.innerHTML = nativeArtist.innerHTML;
      }
      p5ArtistSelect.value = nativeArtist.value;
      const curOpt = nativeArtist.options[nativeArtist.selectedIndex];
      const txt = curOpt ? curOpt.textContent : '全部歌手';
      if (p5ArtistLabel) p5ArtistLabel.textContent = `歌手筛选 · ${txt}`;
      if (p5ArtistPill) p5ArtistPill.textContent = nativeArtist.value ? 'ART' : 'ALL';
    }

    if (nativeType) {
      const meta = TYPE_META[nativeType.value] || TYPE_META.all;
      if (p5TypeLabel) p5TypeLabel.textContent = `曲目类型 · ${meta.label}`;
      if (p5TypePill) p5TypePill.textContent = meta.code;
    }

    if (nativeSort) {
      const meta = SORT_META[nativeSort.value] || SORT_META.updated;
      if (p5SortLabel) p5SortLabel.textContent = `列表排序 · ${meta.label}`;
      if (p5SortPill) p5SortPill.textContent = meta.code;
    }

    if (nativeCacheBtn) {
      const raw = (nativeCacheBtn.textContent || '').trim() || '保存模式：歌曲+解析';
      if (p5CacheLabel) p5CacheLabel.textContent = raw;
      if (p5CachePill) p5CachePill.textContent = raw.includes('仅') ? 'LITE' : 'FULL';
    }

    if (nativeQuotaText && p5QuotaTxt) {
      p5QuotaTxt.textContent = nativeQuotaText.textContent || '已存解析结果：计算中...';
    }
    if (nativeQuotaFill && p5QuotaFill) {
      p5QuotaFill.style.width = nativeQuotaFill.style.width || '0%';
    }
  }

  function syncSelectedSlotUI() {
    const item = libSnap.items.find((it) => it.hash === selectedLibHash) || null;
    if (libGrid) {
      const cards = libGrid.querySelectorAll('.st-music-sounddeck-lib-card');
      cards.forEach((c) => c.classList.toggle('is-p5-selected', c.getAttribute('data-hash') === selectedLibHash));
    }

    if (!item) {
      if (p5PlayLabel) p5PlayLabel.textContent = libSnap.noMatch ? '载入曲目 · 无匹配结果' : '载入曲目 · 暂无曲目';
      if (p5PlayPill) p5PlayPill.textContent = '--';
      if (p5SelPill) p5SelPill.textContent = '--';
      p5TrackChips.forEach((b) => { b.disabled = true; });
      return;
    }

    if (p5PlayLabel) p5PlayLabel.textContent = `载入曲目 · ${item.title}`;
    if (p5PlayPill) p5PlayPill.textContent = item.hasAudio ? '▶ 播放' : '▶ 载入';
    if (p5SelPill) p5SelPill.textContent = `#${item.slotNo}`;
    p5TrackChips.forEach((b) => { b.disabled = false; });
    if (p5DelAudioChip) {
      p5DelAudioChip.style.display = item.hasAudio ? '' : 'none';
    }
  }

  function renderPageDots() {
    if (!p5DotsBox) return;
    const tp = Math.max(1, libSnap.totalPages || 1);
    const curP = Math.max(1, Math.min(tp, libSnap.page || 1));

    // Up to 9 window dots interpolated directly along the [Q]..[E] slash edge!
    const maxDots = 9;
    let startP = 1;
    let endP = tp;
    if (tp > maxDots) {
      startP = Math.max(1, Math.min(tp - maxDots + 1, curP - Math.floor(maxDots / 2)));
      endP = startP + maxDots - 1;
    }
    const count = endP - startP + 1;
    const parts = [];
    for (let i = 0; i < count; i++) {
      const pNum = startP + i;
      const t = count === 1 ? 0.5 : (i + 1) / (count + 1);
      // Exact linear interpolation along the #e2e2e2 / crimson diagonal edge between [Q] (81.8%, 82.15%) and [E] (93.4%, 77.15%)
      const xPct = (81.8 + t * (93.4 - 81.8)).toFixed(2);
      const yPct = (82.15 + t * (77.15 - 82.15)).toFixed(2);
      const activeCls = pNum === curP ? 'is-active' : '';
      parts.push(
        `<button type="button" class="p5-page-dot ${activeCls}" data-p5-goto="${pNum}" style="left:${xPct}%;top:${yPct}%" title="第 ${pNum} / ${tp} 页" aria-label="第 ${pNum} 页"></button>`
      );
    }
    p5DotsBox.innerHTML = parts.join('');
    if (p5PrevPageBtn) p5PrevPageBtn.disabled = curP <= 1;
    if (p5NextPageBtn) p5NextPageBtn.disabled = curP >= tp;
  }

  function triggerSelectedCardAction(selector) {
    if (!libGrid || !selectedLibHash) return;
    const cards = Array.from(libGrid.querySelectorAll('.st-music-sounddeck-lib-card'));
    const card = cards.find((c) => c.getAttribute('data-hash') === selectedLibHash);
    const btn = card?.querySelector(selector);
    btn?.click();
  }

  function onLibraryRendered(payload) {
    libSnap = {
      empty: Boolean(payload?.empty),
      noMatch: Boolean(payload?.noMatch),
      page: payload?.page || 1,
      totalPages: payload?.totalPages || 1,
      filteredCount: payload?.filteredCount || 0,
      totalCount: payload?.totalCount || 0,
      items: Array.isArray(payload?.items) ? payload.items : [],
      setPage: typeof payload?.setPage === 'function' ? payload.setPage : null,
    };

    if (!libSnap.items.length) {
      selectedLibHash = '';
    } else if (!libSnap.items.some((it) => it.hash === selectedLibHash)) {
      const curLoaded = libSnap.items.find((it) => it.isCur);
      selectedLibHash = curLoaded ? curLoaded.hash : libSnap.items[0].hash;
    }

    syncLibraryNativeMirrors();
    syncSelectedSlotUI();
    renderPageDots();
    syncLibraryHintLine();
  }

  // Bind Left 8 Irregular Song Slots: single-click select, double-click (or second click on selected cover) load & play, wheel page flip
  if (libGrid) {
    libGrid.addEventListener('click', (e) => {
      if (!isActive()) return;
      const card = e.target?.closest('.st-music-sounddeck-lib-card');
      if (!card) return;
      // Ignore synthetic programmatic clicks on hidden native action buttons
      if (e.target?.closest('.st-music-sounddeck-lib-acts')) return;
      e.stopPropagation();
      const hash = card.getAttribute('data-hash') || '';
      if (!hash) return;
      const clickedCover = Boolean(e.target?.closest('.st-music-sounddeck-lib-thumb'));
      const wasSelected = selectedLibHash === hash;
      selectedLibHash = hash;
      syncSelectedSlotUI();
      setRightRowFocus(0, false);
      if (clickedCover && wasSelected) {
        triggerSelectedCardAction('[data-lib-load]');
      }
    }, { signal });

    libGrid.addEventListener('dblclick', (e) => {
      if (!isActive()) return;
      const card = e.target?.closest('.st-music-sounddeck-lib-card');
      if (!card) return;
      e.preventDefault();
      e.stopPropagation();
      const hash = card.getAttribute('data-hash') || '';
      if (!hash) return;
      selectedLibHash = hash;
      syncSelectedSlotUI();
      triggerSelectedCardAction('[data-lib-load]');
    }, { signal });

    const onLibWheel = (e) => {
      if (!isActive() || !libSnap.setPage || libSnap.totalPages <= 1) return;
      const pRect = panel.getBoundingClientRect();
      const inLeftCol = pRect.width > 0 && (e.clientX - pRect.left) <= pRect.width * 0.36;
      const inPager = Boolean(e.target?.closest('.p5-lib-dots, .p5-lib-keycap'));
      if (!inLeftCol && !inPager) return;
      if (Math.abs(e.deltaY) < 10) return;
      e.preventDefault();
      const now = Date.now();
      if (now - lastWheelFlipAt < 165) return;
      lastWheelFlipAt = now;
      libSnap.setPage(libSnap.page + (e.deltaY > 0 ? 1 : -1));
    };
    (libPane || libGrid).addEventListener('wheel', onLibWheel, { passive: false, signal });
  }

  // Bind Right 8 P5 ITEM Rows
  p5ItemRows.forEach((row, idx) => {
    row.addEventListener('pointerenter', () => {
      if (!isActive()) return;
      setRightRowFocus(idx, true);
    }, { signal });
    row.addEventListener('pointerleave', () => {
      if (!isActive()) return;
      hoveringRightRow = -1;
      syncLibraryHintLine();
    }, { signal });
  });

  // Row 0: PLAY (Load selected song)
  p5ItemRows[0]?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!isActive()) return;
    setRightRowFocus(0, false);
    triggerSelectedCardAction('[data-lib-load]');
  }, { signal });

  // Row 1: FIND (Live search + clear pill)
  p5ItemRows[1]?.addEventListener('click', (e) => {
    if (!isActive() || e.target?.closest('[data-p5-lib="search-pill"]')) return;
    setRightRowFocus(1, false);
    p5SearchInput?.focus();
  }, { signal });

  p5SearchInput?.addEventListener('focus', () => {
    if (isActive()) setRightRowFocus(1, false);
  }, { signal });

  p5SearchInput?.addEventListener('input', () => {
    if (!nativeSearch) return;
    nativeSearch.value = p5SearchInput.value;
    nativeSearch.dispatchEvent(new hostWin.Event('input', { bubbles: true }));
    syncLibraryNativeMirrors();
  }, { signal });

  p5SearchPill?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!nativeSearch || !p5SearchInput) return;
    if (nativeSearch.value) {
      p5SearchInput.value = '';
      nativeSearch.value = '';
      nativeSearch.dispatchEvent(new hostWin.Event('input', { bubbles: true }));
      syncLibraryNativeMirrors();
    } else {
      p5SearchInput.focus();
    }
  }, { signal });

  // Row 2: ART (Artist filter dropdown)
  p5ArtistSelect?.addEventListener('change', () => {
    if (!nativeArtist) return;
    nativeArtist.value = p5ArtistSelect.value;
    nativeArtist.dispatchEvent(new hostWin.Event('change', { bubbles: true }));
    syncLibraryNativeMirrors();
  }, { signal });

  // Row 3: TYPE (Cycle track filter type)
  p5ItemRows[3]?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!isActive() || !nativeType) return;
    setRightRowFocus(3, false);
    const curIdx = TYPE_ORDER.indexOf(nativeType.value);
    nativeType.value = TYPE_ORDER[(curIdx + 1) % TYPE_ORDER.length];
    nativeType.dispatchEvent(new hostWin.Event('change', { bubbles: true }));
    syncLibraryNativeMirrors();
  }, { signal });

  // Row 4: SORT (Cycle track sort mode)
  p5ItemRows[4]?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!isActive() || !nativeSort) return;
    setRightRowFocus(4, false);
    const curIdx = SORT_ORDER.indexOf(nativeSort.value);
    nativeSort.value = SORT_ORDER[(curIdx + 1) % SORT_ORDER.length];
    nativeSort.dispatchEvent(new hostWin.Event('change', { bubbles: true }));
    syncLibraryNativeMirrors();
  }, { signal });

  // Row 5: SAVE (Toggle audio+analysis vs analysis-only cache mode)
  p5ItemRows[5]?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!isActive() || !nativeCacheBtn) return;
    setRightRowFocus(5, false);
    nativeCacheBtn.click();
    hostWin.queueMicrotask(syncLibraryNativeMirrors);
  }, { signal });

  // Row 6: JSON Backup & Global Actions
  panel.querySelectorAll('[data-p5-act]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!isActive()) return;
      setRightRowFocus(6, false);
      const act = btn.getAttribute('data-p5-act');
      if (act === 'export') nativeExportBtn?.click();
      else if (act === 'import') nativeImportBtn?.click();
      else if (act === 'clear-audio') nativeClearAudioBtn?.click();
      else if (act === 'refresh') nativeRefreshBtn?.click();
    }, { signal });
  });

  // Row 7: Per-Track Actions (Bind / Delete Audio / Delete All)
  p5TrackChips.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!isActive()) return;
      setRightRowFocus(7, false);
      const act = btn.getAttribute('data-p5-track-act');
      if (act === 'bind') triggerSelectedCardAction('[data-lib-bind]');
      else if (act === 'del-audio') triggerSelectedCardAction('[data-lib-del-audio]');
      else if (act === 'del') triggerSelectedCardAction('[data-lib-del]');
    }, { signal });
  });

  // [Q] ● ○ [E] Pager Buttons & Dots
  p5PrevPageBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isActive() && libSnap.setPage) libSnap.setPage(libSnap.page - 1);
  }, { signal });

  p5NextPageBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isActive() && libSnap.setPage) libSnap.setPage(libSnap.page + 1);
  }, { signal });

  p5DotsBox?.addEventListener('click', (e) => {
    const dot = e.target?.closest('[data-p5-goto]');
    if (!dot || !isActive() || !libSnap.setPage) return;
    e.stopPropagation();
    const target = Number(dot.getAttribute('data-p5-goto'));
    if (Number.isFinite(target)) libSnap.setPage(target);
  }, { signal });

  const libMirrorObs = new hostWin.MutationObserver(() => {
    if (isActive()) syncLibraryNativeMirrors();
  });
  for (const el of [nativeArtist, nativeCacheBtn, nativeQuotaText, nativeQuotaFill]) {
    if (el) {
      libMirrorObs.observe(el, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ['style'],
      });
    }
  }

  // ============================================================================
  // 1:1 D5.PNG SUB-API 2-WAY MIRROR & SKILL ROW CONTROLLER
  // ============================================================================
  const nativeApiUrl = panel.querySelector('#st-music-sounddeck-url');
  const nativeApiKey = panel.querySelector('#st-music-sounddeck-key');
  const nativeConnectBtn = panel.querySelector('#st-music-sounddeck-connect');
  const nativeSaveCfgBtn = panel.querySelector('#st-music-sounddeck-save-cfg');
  const nativeConnStatus = panel.querySelector('#st-music-sounddeck-conn-status');
  const nativeModelSelect = panel.querySelector('#st-music-sounddeck-model-select');
  const nativeModelInput = panel.querySelector('#st-music-sounddeck-model');
  const nativeFmtSelect = panel.querySelector('#st-music-sounddeck-fmt');
  const nativeDepthInput = panel.querySelector('#st-music-sounddeck-depth');
  const nativeScanCheck = panel.querySelector('#st-music-sounddeck-scan');
  const nativeCacheCheck = panel.querySelector('#st-music-sounddeck-cache-audio');

  const p5ApiUrl = panel.querySelector('[data-p5-api="url"]');
  const p5ApiKey = panel.querySelector('[data-p5-api="key"]');
  const p5ApiStatus = panel.querySelector('[data-p5-api="status"]');
  const p5ModelSelect = panel.querySelector('[data-p5-api="model-select"]');
  const p5ModelListTxt = panel.querySelector('[data-p5-api="model-list-txt"]');
  const p5ModelListSp = panel.querySelector('[data-p5-api="model-list-sp"]');
  const p5ModelInput = panel.querySelector('[data-p5-api="model"]');
  const p5FmtTxt = panel.querySelector('[data-p5-api="fmt-txt"]');
  const p5FmtSp = panel.querySelector('[data-p5-api="fmt-sp"]');
  const p5DepthSp = panel.querySelector('[data-p5-api="depth-sp"]');
  const p5ScanSp = panel.querySelector('[data-p5-api="scan-sp"]');
  const p5CacheSp = panel.querySelector('[data-p5-api="cache-sp"]');
  const p5SkillRows = Array.from(panel.querySelectorAll('.p5-skill-row'));

  const FMT_META = {
    input_audio: { label: 'input_audio 标准流', code: 'AUDIO' },
    image_url: { label: 'image_url 兼容流', code: 'IMG' },
    file: { label: 'file 文件流', code: 'FILE' },
  };
  const FMT_ORDER = ['input_audio', 'image_url', 'file'];

  function syncApiNativeMirrors() {
    if (p5ApiUrl && nativeApiUrl && hostDoc.activeElement !== p5ApiUrl) {
      p5ApiUrl.value = nativeApiUrl.value || '';
    }
    if (p5ApiKey && nativeApiKey && hostDoc.activeElement !== p5ApiKey) {
      p5ApiKey.value = nativeApiKey.value || '';
    }
    if (p5ApiStatus && nativeConnStatus) {
      p5ApiStatus.textContent = (nativeConnStatus.textContent || '').trim() || '就绪';
    }
    if (p5ModelSelect && nativeModelSelect) {
      const sig = Array.from(nativeModelSelect.options).map((o) => `${o.value}:${o.textContent}`).join('|');
      if (p5ModelSelect.getAttribute('data-sig') !== sig) {
        p5ModelSelect.setAttribute('data-sig', sig);
        p5ModelSelect.innerHTML = nativeModelSelect.innerHTML;
      }
      p5ModelSelect.value = nativeModelSelect.value;
      const realOpts = Array.from(nativeModelSelect.options).filter((o) => o.value);
      const selOpt = nativeModelSelect.options[nativeModelSelect.selectedIndex];
      const labelTxt = selOpt && selOpt.value
        ? `可用模型 · ${selOpt.textContent}`
        : (realOpts.length ? `可用模型 · 点击选择 (${realOpts.length})` : '可用模型 · 先点左侧连接拉取');
      if (p5ModelListTxt) p5ModelListTxt.textContent = labelTxt;
      if (p5ModelListSp) p5ModelListSp.textContent = realOpts.length ? `${realOpts.length} 项` : 'LIST';
    }
    if (p5ModelInput && nativeModelInput && hostDoc.activeElement !== p5ModelInput) {
      p5ModelInput.value = nativeModelInput.value || '';
    }
    if (nativeFmtSelect) {
      const fm = FMT_META[nativeFmtSelect.value] || FMT_META.input_audio;
      if (p5FmtTxt) p5FmtTxt.textContent = `载荷格式 · ${fm.label}`;
      if (p5FmtSp) p5FmtSp.textContent = fm.code;
    }
    if (nativeDepthInput && p5DepthSp) {
      const dv = nativeDepthInput.value !== '' ? nativeDepthInput.value : '4';
      p5DepthSp.textContent = `@D ${dv}`;
    }
    if (nativeScanCheck && p5ScanSp) {
      p5ScanSp.textContent = nativeScanCheck.checked ? 'ON' : 'OFF';
      p5ScanSp.classList.toggle('is-on', Boolean(nativeScanCheck.checked));
    }
    if (nativeCacheCheck && p5CacheSp) {
      p5CacheSp.textContent = nativeCacheCheck.checked ? 'FULL' : 'LITE';
      p5CacheSp.classList.toggle('is-on', Boolean(nativeCacheCheck.checked));
    }
  }

  p5SkillRows.forEach((row, idx) => {
    row.addEventListener('pointerenter', () => {
      if (!isActive()) return;
      p5SkillRows.forEach((r, i) => r.classList.toggle('is-focused', i === idx));
    }, { signal });
  });

  p5ApiUrl?.addEventListener('input', () => {
    if (!nativeApiUrl) return;
    nativeApiUrl.value = p5ApiUrl.value;
    nativeApiUrl.dispatchEvent(new hostWin.Event('input', { bubbles: true }));
    nativeApiUrl.dispatchEvent(new hostWin.Event('change', { bubbles: true }));
  }, { signal });

  p5ApiKey?.addEventListener('input', () => {
    if (!nativeApiKey) return;
    nativeApiKey.value = p5ApiKey.value;
    nativeApiKey.dispatchEvent(new hostWin.Event('input', { bubbles: true }));
    nativeApiKey.dispatchEvent(new hostWin.Event('change', { bubbles: true }));
  }, { signal });

  panel.querySelectorAll('[data-p5-api-act]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!isActive()) return;
      const act = btn.getAttribute('data-p5-api-act');
      if (act === 'connect') nativeConnectBtn?.click();
      else if (act === 'save') nativeSaveCfgBtn?.click();
      hostWin.setTimeout(syncApiNativeMirrors, 60);
    }, { signal });
  });

  p5ModelSelect?.addEventListener('change', () => {
    if (!nativeModelSelect) return;
    nativeModelSelect.value = p5ModelSelect.value;
    nativeModelSelect.dispatchEvent(new hostWin.Event('change', { bubbles: true }));
    hostWin.queueMicrotask(syncApiNativeMirrors);
  }, { signal });

  p5SkillRows[1]?.addEventListener('click', () => {
    if (isActive()) p5ModelInput?.focus();
  }, { signal });

  p5ModelInput?.addEventListener('input', () => {
    if (!nativeModelInput) return;
    nativeModelInput.value = p5ModelInput.value;
    nativeModelInput.dispatchEvent(new hostWin.Event('input', { bubbles: true }));
    nativeModelInput.dispatchEvent(new hostWin.Event('change', { bubbles: true }));
  }, { signal });

  p5SkillRows[2]?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!isActive() || !nativeFmtSelect) return;
    const cur = FMT_ORDER.indexOf(nativeFmtSelect.value);
    nativeFmtSelect.value = FMT_ORDER[(cur + 1) % FMT_ORDER.length];
    nativeFmtSelect.dispatchEvent(new hostWin.Event('change', { bubbles: true }));
    syncApiNativeMirrors();
  }, { signal });

  panel.querySelectorAll('[data-p5-depth]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!isActive() || !nativeDepthInput) return;
      const step = Number(btn.getAttribute('data-p5-depth')) || 0;
      const cur = Number(nativeDepthInput.value);
      const base = Number.isFinite(cur) ? cur : 4;
      const next = Math.max(0, Math.min(20, base + step));
      nativeDepthInput.value = String(next);
      nativeDepthInput.dispatchEvent(new hostWin.Event('input', { bubbles: true }));
      nativeDepthInput.dispatchEvent(new hostWin.Event('change', { bubbles: true }));
      syncApiNativeMirrors();
    }, { signal });
  });

  p5SkillRows[4]?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!isActive() || !nativeScanCheck) return;
    nativeScanCheck.click();
    syncApiNativeMirrors();
  }, { signal });

  p5SkillRows[5]?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!isActive() || !nativeCacheCheck) return;
    nativeCacheCheck.click();
    syncApiNativeMirrors();
  }, { signal });

  if (apiPane) {
    apiPane.addEventListener('input', () => { if (isActive()) syncApiNativeMirrors(); }, { signal });
    apiPane.addEventListener('change', () => { if (isActive()) syncApiNativeMirrors(); }, { signal });
  }
  for (const el of [nativeConnStatus, nativeModelSelect]) {
    if (el) {
      libMirrorObs.observe(el, { childList: true, subtree: true, characterData: true });
    }
  }

  // ============================================================================
  // SCENE ROUTER, PALM MENU & CALLING CARD WIDGET
  // ============================================================================
  function applyPlayerPlateImmediate() {
    const tag = getPlayerPlateTag();
    const targetSrc = asset(getPlayerPlateName());
    if (subPlateImg.getAttribute('data-plate') !== tag) {
      subPlateImg.setAttribute('data-plate', tag);
      subPlateImg.src = targetSrc;
    }
  }

  function setScene(scene) {
    currentScene = scene;
    panel.dataset.p5Scene = scene;
    if (SUB_PLATES[scene]) {
      if (scene === 'player') {
        applyPlayerPlateImmediate();
      } else {
        const targetSrc = asset(SUB_PLATES[scene]);
        if (subPlateImg.getAttribute('data-plate') !== scene) {
          subPlateImg.setAttribute('data-plate', scene);
          subPlateImg.src = targetSrc;
        }
      }
      if (state.activeTab !== scene) {
        switchTab(scene);
      }
    }
    if (scene === 'player') {
      scheduleBallisticRaf();
    } else {
      stopBallisticRaf();
    }
    if (scene === 'library') {
      syncLibraryNativeMirrors();
    } else if (scene === 'settings') {
      syncApiNativeMirrors();
    }
    if (scene === 'main') {
      hostWin.requestAnimationFrame(() => updatePalmSelection(selectedIdx));
    }
    syncMobileSceneChrome();
  }


  // ============================================================================
  // MOBILE (< 768px) P5R OFFICIAL 20-CHARACTER SNS / IM CONTROLLER
  // ============================================================================
  const isMobileSns = () => (hostWin.innerWidth || hostDoc.documentElement?.clientWidth || 1024) < 768;
  const nativeCloseBtn = panel.querySelector('#st-music-sounddeck-close');

  const p5mChanBadge = panel.querySelector('[data-p5m="chan-badge"]');
  const p5mLrcModeTxt = panel.querySelector('[data-p5m="lrc-mode-txt"]');
  const p5mBackBtn = panel.querySelector('[data-p5m="back-btn"]');
  const p5mLockState = panel.querySelector('[data-p5m="lock-state"]');
  const p5mLockSong = panel.querySelector('[data-p5m="lock-song"]');
  const p5mRosterRail = panel.querySelector('[data-p5m="roster-rail"]');
  const p5mRosterChips = Array.from(panel.querySelectorAll('[data-p5m-char]'));
  const p5mDmAv = panel.querySelector('[data-p5m="dm-av"]');
  const p5mDmWho = panel.querySelector('[data-p5m="dm-who"]');
  const p5mDmLine = panel.querySelector('[data-p5m="dm-line"]');
  const p5mDmGo = panel.querySelector('[data-p5m="dm-go"]');
  const p5mMainSong = panel.querySelector('[data-p5m="main-song"]');
  const p5mMainTime = panel.querySelector('[data-p5m="main-time"]');
  const p5mMainProg = panel.querySelector('[data-p5m="main-prog"]');
  const p5mMainPlay = panel.querySelector('[data-p5m="main-play"]');

  const p5mCastModeLbl = panel.querySelector('[data-p5m="cast-mode-lbl"]');
  const p5mCastPicker = panel.querySelector('[data-p5m="cast-picker"]');
  const p5mValveChip = panel.querySelector('[data-p5m="valve-chip"]');
  const p5mKPrevRow = panel.querySelector('[data-p5m="k-prev-row"]');
  const p5mKPrevAv = panel.querySelector('[data-p5m="k-prev-av"]');
  const p5mKPrevWho = panel.querySelector('[data-p5m="k-prev-who"]');
  const p5mKPrevTxt = panel.querySelector('[data-p5m="k-prev-txt"]');
  const p5mKCurAv = panel.querySelector('[data-p5m="k-cur-av"]');
  const p5mKCurWho = panel.querySelector('[data-p5m="k-cur-who"]');
  const p5mKCurSeg = panel.querySelector('[data-p5m="k-cur-seg"]');
  const p5mKCurTxt = panel.querySelector('[data-p5m="k-cur-txt"]');
  const p5mKCurFill = panel.querySelector('[data-p5m="k-cur-fill"]');
  const p5mKNextRow = panel.querySelector('[data-p5m="k-next-row"]');
  const p5mKNextAv = panel.querySelector('[data-p5m="k-next-av"]');
  const p5mKNextWho = panel.querySelector('[data-p5m="k-next-who"]');
  const p5mKNextTxt = panel.querySelector('[data-p5m="k-next-txt"]');
  const p5mKMoodTxt = panel.querySelector('[data-p5m="k-mood-txt"]');

  const p5mCovImg = panel.querySelector('[data-p5m="cov-img"]');
  const p5mSongTitle = panel.querySelector('[data-p5m="song-title"]');
  const p5mSongSub = panel.querySelector('[data-p5m="song-sub"]');
  const p5mPlayTime = panel.querySelector('[data-p5m="play-time"]');
  const p5mPlayProg = panel.querySelector('[data-p5m="play-prog"]');
  const p5mPlayBtn = panel.querySelector('[data-p5m="play-btn"]');
  const p5mValveBtn = panel.querySelector('[data-p5m="valve-btn"]');
  const p5mToolsBtn = panel.querySelector('[data-p5m="tools-btn"]');
  const p5mToolsDrawer = panel.querySelector('[data-p5m="tools-drawer"]');
  const p5mInstChip = panel.querySelector('[data-p5m="inst-chip"]');
  const p5mStopChip = panel.querySelector('[data-p5m="stop-chip"]');
  const p5mVolLbl = panel.querySelector('[data-p5m="vol-lbl"]');
  const p5mVolRail = panel.querySelector('[data-p5m="vol-rail"]');
  const p5mVolFill = panel.querySelector('[data-p5m="vol-fill"]');
  const p5mSubNavBtns = Array.from(panel.querySelectorAll('.p5m-snav-btn'));

  let activeDmCharIdx = 0;
  let pinnedSingerIdx = -1; // -1 = all 19 characters rotate line-by-line!
  let p5mToolsOpen = false;
  let p5mPickerOpen = false;
  let lastMobileCueIdx = -99;
  let mobileKcSpans = [];

  const CHAN_BADGE_MAP = {
    start: 'SNS 未读通知',
    main: '怪盗全员 (19)',
    player: 'SNS 舞台群聊',
    library: '双叶·曲库频道',
    lore: '祐介·世界书群',
    settings: '真·天鹅绒接口',
  };

  const TAB_GO_NAMES = {
    player: '去舞台 ▸',
    library: '去曲库 ▸',
    lore: '世界书 ▸',
    settings: '副API ▸',
    skins: '去换肤 ▸',
    start: '看锁屏 ▸',
  };

  function syncMobileSceneChrome() {
    if (p5mChanBadge) {
      const bTxt = CHAN_BADGE_MAP[currentScene] || '怪盗全员 (19)';
      if (p5mChanBadge.textContent !== bTxt) p5mChanBadge.textContent = bTxt;
    }
    if (p5mBackBtn) {
      const backLbl = currentScene === 'main' ? '锁屏' : (currentScene === 'start' ? '主群' : '↩ 主群');
      if (p5mBackBtn.textContent !== backLbl) p5mBackBtn.textContent = backLbl;
    }
    if (p5mLrcModeTxt) {
      const mLbl = lyricViewMode === 'full' ? '✦ 对话词' : '✦ 全屏词';
      if (p5mLrcModeTxt.textContent !== mLbl) p5mLrcModeTxt.textContent = mLbl;
    }
    p5mSubNavBtns.forEach((b) => {
      b.classList.toggle('is-on', b.getAttribute('data-p5m-chan') === currentScene);
    });
  }

  function selectRosterChar(charIdx) {
    activeDmCharIdx = SNS_CAST[charIdx] ? charIdx : 0;
    const c = SNS_CAST[activeDmCharIdx];
    p5mRosterChips.forEach((chip) => {
      chip.classList.toggle('is-on', Number(chip.getAttribute('data-p5m-char')) === activeDmCharIdx);
    });
    if (p5mDmAv) p5mDmAv.innerHTML = renderSnsAv(activeDmCharIdx, 'is-sm');
    if (p5mDmWho) p5mDmWho.innerHTML = `${c.code} · ${c.cn} <small>在线 19/19</small>`;
    if (p5mDmLine) p5mDmLine.textContent = c.line;
    if (p5mDmGo) {
      p5mDmGo.textContent = TAB_GO_NAMES[c.tab] || '去舞台 ▸';
      p5mDmGo.setAttribute('data-target-tab', c.tab);
    }
  }

  function pickSpeakerForCue(cueIdx) {
    if (pinnedSingerIdx >= 0 && SNS_CAST[pinnedSingerIdx]) {
      if (cueIdx < 0) return SNS_CAST[(pinnedSingerIdx + 4) % 19];
      return SNS_CAST[pinnedSingerIdx];
    }
    // Rotate across all 19 playable/confidant characters deterministically with coprime stride 7 so consecutive lines always feature diverse Phantom Thieves & Confidants!
    const seed = hashRansomSeed(lastBallisticKey || 'p5r') % 19;
    const idx = (((cueIdx < 0 ? 18 : cueIdx) * 7 + seed) % 19 + 19) % 19;
    return SNS_CAST[idx];
  }

  function renderMobileKaraokeFrame(curSec, snap, forceSnap = false) {
    if (!p5mKCurTxt) return;
    const { loaded, dur, title, timeline, playing } = snap || {};

    if (!timeline || !Array.isArray(timeline.segments) || !timeline.segments.length) {
      const stateCode = loaded ? (playing ? -2 : -3) : -4;
      if (forceSnap || lastMobileCueIdx !== stateCode) {
        lastMobileCueIdx = stateCode;
        const cleanT = loaded && title && title !== '未导入音频' ? title : '等待载入音律';
        if (p5mKPrevAv) p5mKPrevAv.innerHTML = renderSnsAv(2, 'is-sm');
        if (p5mKPrevWho) p5mKPrevWho.textContent = 'SKULL · 坂本龙司';
        if (p5mKPrevTxt) p5mKPrevTxt.textContent = loaded ? '音频已经装填进来了，快点解析词轴吧！' : '喂莲，点下面「装填▾」导入一首曲子，或者直接去曲库挑！';
        p5mKPrevRow?.removeAttribute('data-seek-sec');

        const leadC = pinnedSingerIdx >= 0 ? SNS_CAST[pinnedSingerIdx] : SNS_CAST[1];
        if (p5mKCurAv) p5mKCurAv.innerHTML = renderSnsAv(leadC.idx);
        if (p5mKCurWho) p5mKCurWho.textContent = `${leadC.code} · ${leadC.cn}`;
        if (p5mKCurSeg) p5mKCurSeg.textContent = loaded ? (playing ? '● PLAYING' : '○ PAUSED') : 'STANDBY';
        p5mKCurTxt.innerHTML = loaded
          ? `♪ ${escapeText(cleanT)} <b class="p5m-k-tag">${playing ? '播放中·待解析' : '已就绪·待解析'}</b>`
          : `♪ 怪盗团 19 人待命中 <b class="p5m-k-tag">等待选曲</b>`;
        mobileKcSpans = [];

        if (p5mKNextAv) p5mKNextAv.innerHTML = renderSnsAv(6, 'is-sm');
        if (p5mKNextWho) p5mKNextWho.textContent = 'NAVI · 佐仓双叶';
        if (p5mKNextTxt) p5mKNextTxt.textContent = '解析完成后，大家会在群里一句一句同步接力唱词哦！';
        p5mKNextRow?.removeAttribute('data-seek-sec');
      }
      const pct = dur > 0 ? Math.min(100, Math.max(0, (curSec / dur) * 100)) : 0;
      if (p5mKCurFill) p5mKCurFill.style.width = `${pct.toFixed(1)}%`;
      return;
    }

    if (!ballisticCues.length) {
      if (forceSnap || lastMobileCueIdx !== -11) {
        lastMobileCueIdx = -11;
        if (p5mKCurAv) p5mKCurAv.innerHTML = renderSnsAv(5);
        if (p5mKCurWho) p5mKCurWho.textContent = 'QUEEN · 新岛真';
        if (p5mKCurSeg) p5mKCurSeg.textContent = 'SYNC LOCK';
        p5mKCurTxt.innerHTML = `未播段落防剧透锁定中 · 推进至 <b class="p5m-k-tag">${ballisticNextLocked ? formatTime(ballisticNextLocked.start) : '下一段'}</b> 解锁`;
        mobileKcSpans = [];
        if (p5mKPrevTxt) p5mKPrevTxt.textContent = '聚焦阀门保护已开启';
        if (p5mKNextTxt) p5mKNextTxt.textContent = '也可点下方「聚焦」切换为「全曲」预览全篇';
      }
      if (p5mKCurFill) p5mKCurFill.style.width = '0%';
      return;
    }

    let activeIdx = 0;
    for (let i = 0; i < ballisticCues.length; i++) {
      if (curSec >= ballisticCues[i].start - 0.03) activeIdx = i;
      else break;
    }

    const curCue = ballisticCues[activeIdx];
    const prevCue = activeIdx > 0 ? ballisticCues[activeIdx - 1] : null;
    const nextCue = activeIdx + 1 < ballisticCues.length ? ballisticCues[activeIdx + 1] : null;

    if (forceSnap || activeIdx !== lastMobileCueIdx) {
      lastMobileCueIdx = activeIdx;

      // Previous bubble
      const prevSpk = prevCue ? pickSpeakerForCue(activeIdx - 1) : SNS_CAST[10];
      if (p5mKPrevAv) p5mKPrevAv.innerHTML = renderSnsAv(prevSpk.idx, 'is-sm');
      if (p5mKPrevWho) p5mKPrevWho.textContent = `${prevSpk.code} · ${prevSpk.cn}`;
      if (p5mKPrevTxt) p5mKPrevTxt.textContent = prevCue ? prevCue.text : '— 潜入曲目起始 —';
      if (prevCue) p5mKPrevRow?.setAttribute('data-seek-sec', String(prevCue.start));
      else p5mKPrevRow?.removeAttribute('data-seek-sec');

      // Active Karaoke hero bubble
      const curSpk = pickSpeakerForCue(activeIdx);
      if (p5mKCurAv) p5mKCurAv.innerHTML = renderSnsAv(curSpk.idx);
      if (p5mKCurWho) p5mKCurWho.textContent = `${curSpk.code} · ${curSpk.cn}`;
      if (p5mKCurSeg) p5mKCurSeg.textContent = `${formatTime(curCue.start)} // ${curCue.segCode}`;
      p5mKCurTxt.innerHTML = Array.from(String(curCue.text || '')).map((ch) => `<i class="p5m-kc">${escapeText(ch)}</i>`).join('');
      mobileKcSpans = Array.from(p5mKCurTxt.querySelectorAll('.p5m-kc'));

      // Next bubble
      const nextSpk = nextCue
        ? (pinnedSingerIdx >= 0 ? SNS_CAST[(pinnedSingerIdx + 1) % 19] : pickSpeakerForCue(activeIdx + 1))
        : SNS_CAST[8];
      if (p5mKNextAv) p5mKNextAv.innerHTML = renderSnsAv(nextSpk.idx, 'is-sm');
      if (p5mKNextWho) p5mKNextWho.textContent = `${nextSpk.code} · ${nextSpk.cn}`;
      if (nextCue) {
        if (p5mKNextTxt) p5mKNextTxt.textContent = nextCue.text;
        p5mKNextRow?.setAttribute('data-seek-sec', String(nextCue.start));
      } else if (ballisticNextLocked) {
        if (p5mKNextTxt) p5mKNextTxt.textContent = `⛓ 下一段 [${ballisticNextLocked.label}] @ ${formatTime(ballisticNextLocked.start)} 待解锁`;
        p5mKNextRow?.removeAttribute('data-seek-sec');
      } else {
        if (p5mKNextTxt) p5mKNextTxt.textContent = '◆ END OF TRACK // 曲终余韵';
        p5mKNextRow?.removeAttribute('data-seek-sec');
      }

      if (p5mKMoodTxt) {
        p5mKMoodTxt.textContent = `NAVI 监听：${curCue.mood}`;
      }
    }

    const span = Math.max(0.25, curCue.end - curCue.start);
    const kPct = Math.min(100, Math.max(0, ((curSec - curCue.start) / span) * 100));
    if (p5mKCurFill) p5mKCurFill.style.width = `${kPct.toFixed(1)}%`;
    if (mobileKcSpans.length) {
      const exact = (kPct / 100) * mobileKcSpans.length;
      const doneN = Math.floor(exact);
      for (let i = 0; i < mobileKcSpans.length; i++) {
        const el = mobileKcSpans[i];
        const sung = i < doneN || kPct >= 99.5;
        const cur = !sung && i === doneN && kPct > 0.2;
        if (el.classList.contains('is-sung') !== sung) el.classList.toggle('is-sung', sung);
        if (el.classList.contains('is-cur') !== cur) el.classList.toggle('is-cur', cur);
      }
    }
  }

  function syncMobileSnsMirrors(s) {
    const { playing, cur, dur, pct, loaded, title, timeline, mode, coverUrl } = s;
    const cleanSong = (loaded && title && title !== '未导入音频')
      ? title
      : (timeline?.song_title || (nativeSongName?.textContent?.trim()) || '未导入音频');
    const timeStr = `${formatTime(cur)} / ${formatTime(dur)}`;
    const pctStr = `${Math.min(100, Math.max(0, Number(pct) || 0)).toFixed(1)}%`;

    if (p5mLockState) {
      const ls = playing ? `ON AIR · ${formatTime(cur)}` : (loaded ? 'READY' : 'STANDBY');
      if (p5mLockState.textContent !== ls) p5mLockState.textContent = ls;
    }
    if (p5mLockSong) {
      const lSong = (loaded || timeline) ? `♪ 当前曲目：${cleanSong}` : '♪ 等待导入音频或从曲库选歌';
      if (p5mLockSong.textContent !== lSong) p5mLockSong.textContent = lSong;
    }
    if (p5mMainSong && p5mMainSong.textContent !== cleanSong) p5mMainSong.textContent = cleanSong;
    if (p5mMainTime && p5mMainTime.textContent !== timeStr) p5mMainTime.textContent = timeStr;
    if (p5mMainProg) p5mMainProg.style.width = pctStr;
    if (p5mMainPlay) {
      const mpTxt = playing ? '❚❚ 暂停潜入' : ((loaded || timeline) ? '▶ 立即试播' : '↑ 导入音频');
      if (p5mMainPlay.textContent !== mpTxt) p5mMainPlay.textContent = mpTxt;
    }

    const nextCov = coverUrl || asset('cover.webp');
    if (p5mCovImg && p5mCovImg.getAttribute('data-src') !== nextCov) {
      p5mCovImg.setAttribute('data-src', nextCov);
      p5mCovImg.src = nextCov;
    }
    if (p5mSongTitle && p5mSongTitle.textContent !== cleanSong) p5mSongTitle.textContent = cleanSong;
    if (p5mSongSub) {
      const wbTxt = (nativeBadgeWb?.textContent || '').trim() || '独立新歌';
      const tpTxt = (nativeBadgeType?.textContent || '').trim() || '人声歌曲';
      const shortWb = wbTxt.includes('无世界书') ? '无世界书' : wbTxt.replace(/^世界书[:：]\s*/, 'WB: ');
      const subL = `${shortWb} · ${tpTxt.replace(/\s*·.*$/, '')}`;
      if (p5mSongSub.textContent !== subL) p5mSongSub.textContent = subL;
    }
    if (p5mPlayTime && p5mPlayTime.textContent !== timeStr) p5mPlayTime.textContent = timeStr;
    if (p5mPlayProg) p5mPlayProg.style.width = pctStr;
    if (p5mPlayBtn) {
      const pbTxt = playing ? '❚❚ 暂停' : ((loaded || timeline) ? '▶ 播放' : '↑ 导入音频');
      if (p5mPlayBtn.textContent !== pbTxt) p5mPlayBtn.textContent = pbTxt;
      p5mPlayBtn.classList.toggle('is-on', Boolean(playing));
    }
    const vShort = VALVE_SHORT[mode] || '聚焦';
    if (p5mValveBtn && p5mValveBtn.textContent !== vShort) p5mValveBtn.textContent = vShort;
    if (p5mValveChip) {
      const vc = (nativeHdrRight && nativeHdrRight.textContent.trim()) || MODE_LABELS[mode] || '聚焦聆听';
      if (p5mValveChip.textContent !== vc) p5mValveChip.textContent = vc;
    }
    if (p5mInstChip && nativeInstBtn) {
      const ic = (nativeInstBtn.textContent || '').includes('开') ? '纯音:开' : '纯音:关';
      if (p5mInstChip.textContent !== ic) p5mInstChip.textContent = ic;
    }
    if (p5mStopChip && nativeAutopauseBtn) {
      const sc = (nativeAutopauseBtn.textContent || '').includes('开') ? '段末停:开' : '段末停:关';
      if (p5mStopChip.textContent !== sc) p5mStopChip.textContent = sc;
    }
    if (p5mVolLbl) {
      const vInfo = typeof getVolumeInfo === 'function' ? getVolumeInfo() : null;
      const pctNum = vInfo ? (vInfo.muted ? 0 : Math.round(vInfo.vol * 100)) : 85;
      const vTxt = (vInfo && vInfo.muted) || (nativeVolReadout?.textContent === 'MUTE') ? '静音' : `音量 ${pctNum}%`;
      if (p5mVolLbl.textContent !== vTxt) p5mVolLbl.textContent = vTxt;
      if (p5mVolFill) p5mVolFill.style.width = `${pctNum}%`;
    }

    syncMobileSceneChrome();
  }

  // Delegated click handling for all Mobile SNS controls
  panel.addEventListener('click', (e) => {
    if (!isActive()) return;

    const charBtn = e.target?.closest('[data-p5m-char]');
    if (charBtn) {
      e.stopPropagation();
      selectRosterChar(Number(charBtn.getAttribute('data-p5m-char')));
      return;
    }

    const rScrollBtn = e.target?.closest('[data-p5m-rscroll]');
    if (rScrollBtn && p5mRosterRail) {
      e.stopPropagation();
      const dir = Number(rScrollBtn.getAttribute('data-p5m-rscroll')) || 1;
      p5mRosterRail.scrollBy({ left: dir * 168, behavior: 'smooth' });
      return;
    }

    const pinBtn = e.target?.closest('[data-p5m-pin]');
    if (pinBtn) {
      e.stopPropagation();
      pinnedSingerIdx = Number(pinBtn.getAttribute('data-p5m-pin'));
      panel.querySelectorAll('[data-p5m-pin]').forEach((b) => {
        b.classList.toggle('is-on', Number(b.getAttribute('data-p5m-pin')) === pinnedSingerIdx);
      });
      if (p5mCastModeLbl) {
        p5mCastModeLbl.textContent = pinnedSingerIdx < 0
          ? '✦ 群聊轮唱：全员 19 人 ▾'
          : `✦ 指定领唱：${SNS_CAST[pinnedSingerIdx]?.cn || '雨宫莲'} ▾`;
      }
      p5mPickerOpen = false;
      if (p5mCastPicker) p5mCastPicker.hidden = true;
      lastMobileCueIdx = -99;
      if (lastSyncSnapshot) renderMobileKaraokeFrame(getCurrentPlaybackSec(), lastSyncSnapshot, true);
      return;
    }

    const chanBtn = e.target?.closest('[data-p5m-chan]');
    if (chanBtn) {
      e.stopPropagation();
      const targetTab = chanBtn.getAttribute('data-p5m-chan');
      const cIdx = chanBtn.getAttribute('data-p5m-cidx');
      if (cIdx !== null) {
        panel.querySelectorAll('.p5m-chan-row').forEach((r, idx) => r.classList.toggle('is-sel', idx === Number(cIdx)));
      }
      if (targetTab === 'skins') {
        skinBtn?.click();
      } else if (targetTab) {
        setScene(targetTab);
      }
      return;
    }

    const toolBtn = e.target?.closest('[data-p5m-tool]');
    if (toolBtn) {
      e.stopPropagation();
      const t = toolBtn.getAttribute('data-p5m-tool');
      if (t === 'pick') nativePickBtn?.click();
      else if (t === 'analyze') nativeAnalyzeBtn?.click();
      else if (t === 'reanalyze') nativeReanalyzeBtn?.click();
      else if (t === 'bindlib') nativeBindLibBtn?.click();
      else if (t === 'inst') nativeInstBtn?.click();
      else if (t === 'autopause') nativeAutopauseBtn?.click();
      else if (t === 'mute') nativeMuteBtn?.click();
      return;
    }

    const kSeekRow = e.target?.closest('.p5m-krow[data-seek-sec]');
    if (kSeekRow) {
      e.stopPropagation();
      const sec = Number(kSeekRow.getAttribute('data-seek-sec'));
      const dur = getEffectiveDuration();
      if (Number.isFinite(sec) && sec >= 0 && dur > 0) {
        seekRatio(Math.min(1, Math.max(0, (sec + 0.02) / dur)));
      }
      return;
    }

    const actBtn = e.target?.closest('[data-p5m-act]');
    if (actBtn) {
      e.stopPropagation();
      const act = actBtn.getAttribute('data-p5m-act');
      if (act === 'unlock') {
        setScene('main');
      } else if (act === 'brand') {
        setScene(currentScene === 'main' ? 'start' : 'main');
      } else if (act === 'nav-back') {
        setScene(currentScene === 'main' ? 'start' : 'main');
      } else if (act === 'close') {
        if (nativeCloseBtn) nativeCloseBtn.click();
        else panel.classList.remove('open');
      } else if (act === 'lrc-mode') {
        setLyricViewMode(lyricViewMode === 'full' ? 'ballistic' : 'full');
        syncMobileSceneChrome();
      } else if (act === 'dm-go') {
        const t = actBtn.getAttribute('data-target-tab') || 'player';
        if (t === 'skins') skinBtn?.click();
        else setScene(t);
      } else if (act === 'play') {
        if (!state.file && !state.timeline) nativePickBtn?.click();
        else togglePlayPause();
      } else if (act === 'back10') {
        const dur = getEffectiveDuration();
        if (dur > 0) seekRatio(Math.min(1, Math.max(0, (getCurrentPlaybackSec() - 10) / dur)));
      } else if (act === 'fwd10') {
        const dur = getEffectiveDuration();
        if (dur > 0) seekRatio(Math.min(1, Math.max(0, (getCurrentPlaybackSec() + 10) / dur)));
      } else if (act === 'valve') {
        const curMode = state.config?.mode || 'focus';
        const nextMode = VALVE_ORDER[(VALVE_ORDER.indexOf(curMode) + 1) % VALVE_ORDER.length];
        panel.querySelector(`.st-music-sounddeck-action-bar [data-mode="${nextMode}"]`)?.click();
      } else if (act === 'tools') {
        p5mToolsOpen = !p5mToolsOpen;
        if (p5mToolsDrawer) p5mToolsDrawer.hidden = !p5mToolsOpen;
        if (p5mToolsBtn) p5mToolsBtn.textContent = p5mToolsOpen ? '收起▴' : '装填▾';
      } else if (act === 'toggle-cast-picker') {
        p5mPickerOpen = !p5mPickerOpen;
        if (p5mCastPicker) p5mCastPicker.hidden = !p5mPickerOpen;
      } else if (act === 'cover') {
        nativeArtBox?.click();
      } else if (act === 'edit-title') {
        nativeSongName?.click();
      }
    }
  }, { signal });

  // Touch-draggable progress bars on Mobile SNS Docks
  panel.querySelectorAll('[data-p5m-seek]').forEach((bar) => {
    let seeking = false;
    const applySeek = (ev) => {
      const r = bar.getBoundingClientRect();
      if (r.width <= 4 || getEffectiveDuration() <= 0) return;
      const ratio = Math.min(1, Math.max(0, (ev.clientX - r.left) / r.width));
      seekRatio(ratio);
    };
    bar.addEventListener('pointerdown', (e) => {
      if (!isActive() || (e.button !== undefined && e.button !== 0)) return;
      e.stopPropagation();
      seeking = true;
      try { bar.setPointerCapture(e.pointerId); } catch {}
      applySeek(e);
    }, { signal });
    bar.addEventListener('pointermove', (e) => {
      if (!seeking) return;
      e.preventDefault();
      applySeek(e);
    }, { signal });
    const stopSeek = (e) => {
      if (!seeking) return;
      seeking = false;
      try { bar.releasePointerCapture(e.pointerId); } catch {}
    };
    bar.addEventListener('pointerup', stopSeek, { signal });
    bar.addEventListener('pointercancel', stopSeek, { signal });
  });

  // Touch-draggable volume rail in Mobile SNS tools drawer
  if (p5mVolRail) {
    let draggingMVol = false;
    const applyMVol = (ev) => {
      if (typeof setVolumeRatio !== 'function') return;
      const r = p5mVolRail.getBoundingClientRect();
      if (r.width <= 4) return;
      setVolumeRatio(Math.min(1, Math.max(0, (ev.clientX - r.left) / r.width)));
    };
    p5mVolRail.addEventListener('pointerdown', (e) => {
      if (!isActive() || (e.button !== undefined && e.button !== 0)) return;
      e.stopPropagation();
      draggingMVol = true;
      try { p5mVolRail.setPointerCapture(e.pointerId); } catch {}
      applyMVol(e);
    }, { signal });
    p5mVolRail.addEventListener('pointermove', (e) => {
      if (!draggingMVol) return;
      e.preventDefault();
      applyMVol(e);
    }, { signal });
    const stopMVol = (e) => {
      if (!draggingMVol) return;
      draggingMVol = false;
      try { p5mVolRail.releasePointerCapture(e.pointerId); } catch {}
    };
    p5mVolRail.addEventListener('pointerup', stopMVol, { signal });
    p5mVolRail.addEventListener('pointercancel', stopMVol, { signal });
  }

  panel.dataset.p5Equip = 'pre';
  panel.dataset.p5LrcMode = lyricViewMode;
  setScene('start');
  panel.dataset.p5Lore = loreMode;

  function setLyricViewMode(nextMode) {
    lyricViewMode = nextMode === 'full' ? 'full' : 'ballistic';
    panel.dataset.p5LrcMode = lyricViewMode;
    if (p5ModeTxt) {
      p5ModeTxt.textContent = lyricViewMode === 'full' ? '弹道歌词' : '全屏歌词';
    }
    if (lyricViewMode === 'full') {
      if (equipPlaying) scheduleBallisticRaf();
      hostWin.requestAnimationFrame(() => {
        const curBlk = nativeLyricScroll?.querySelector('.st-music-sounddeck-lyric-block.current');
        if (curBlk) curBlk.scrollIntoView({ block: 'center', behavior: 'smooth' });
      });
    } else {
      if (lastSyncSnapshot) {
        renderBallisticFrame(getCurrentPlaybackSec(), lastSyncSnapshot, true);
        renderMobileKaraokeFrame(getCurrentPlaybackSec(), lastSyncSnapshot, true);
      }
      scheduleBallisticRaf();
    }
  }

  p5ModeToggleBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!isActive()) return;
    setLyricViewMode(lyricViewMode === 'full' ? 'ballistic' : 'full');
  }, { signal });

  p5BsPrev?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!isActive()) return;
    const targetSec = Number(p5BsPrev.getAttribute('data-seek-sec'));
    const dur = getEffectiveDuration();
    if (Number.isFinite(targetSec) && targetSec >= 0 && dur > 0) {
      seekRatio(Math.min(1, Math.max(0, (targetSec + 0.02) / dur)));
    }
  }, { signal });

  p5BsNext?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!isActive()) return;
    const targetSec = Number(p5BsNext.getAttribute('data-seek-sec'));
    const dur = getEffectiveDuration();
    if (Number.isFinite(targetSec) && targetSec >= 0 && dur > 0) {
      seekRatio(Math.min(1, Math.max(0, (targetSec + 0.02) / dur)));
    }
  }, { signal });

  // Bind Concept 02 Sash & Right-Edge Diagonal Laser Progress Blade events
  sashCoverBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isActive()) nativeArtBox?.click();
  }, { signal });

  sashSongTitle?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isActive()) nativeSongName?.click();
  }, { signal });

  // Diagonal Laser Blade click & pointer-drag scrub
  if (bladeHit) {
    let scrubbingBlade = false;
    const scrubFromEvent = (ev) => {
      const pRect = panel.getBoundingClientRect();
      if (!pRect.height || getEffectiveDuration() <= 0) return;
      const maxYRatio = equipPlaying ? (480.0 / 1080.0) : (560.0 / 1080.0);
      const relY = (ev.clientY - pRect.top) / (pRect.height * maxYRatio);
      const ratio = Math.min(1, Math.max(0, relY));
      seekRatio(ratio);
      updateEdgeLaserBlade(ratio * getEffectiveDuration(), getEffectiveDuration());
    };
    bladeHit.addEventListener('pointerdown', (e) => {
      if (!isActive() || (e.button !== undefined && e.button !== 0)) return;
      e.stopPropagation();
      scrubbingBlade = true;
      try { bladeHit.setPointerCapture(e.pointerId); } catch {}
      scrubFromEvent(e);
    }, { signal });
    bladeHit.addEventListener('pointermove', (e) => {
      if (!scrubbingBlade) return;
      e.preventDefault();
      scrubFromEvent(e);
    }, { signal });
    const endBladeScrub = (e) => {
      if (!scrubbingBlade) return;
      scrubbingBlade = false;
      try { bladeHit.releasePointerCapture(e.pointerId); } catch {}
    };
    bladeHit.addEventListener('pointerup', endBladeScrub, { signal });
    bladeHit.addEventListener('pointercancel', endBladeScrub, { signal });
  }

  // Hover highlight shard across the 4 Atlus diagonal rows
  sashRows.forEach((row, idx) => {
    row.addEventListener('pointerenter', () => {
      if (isActive()) setSashRowActive(idx);
    }, { signal });
    row.addEventListener('pointerleave', () => {
      if (isActive()) setSashRowActive(sashToolsOpen ? 2 : 0);
    }, { signal });
  });

  // Row 0: Play / Pause (or Import if empty) + -10s / +10s
  sashBack10Btn?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!isActive()) return;
    const dur = getEffectiveDuration();
    if (dur > 0) seekRatio(Math.min(1, Math.max(0, (getCurrentPlaybackSec() - 10) / dur)));
  }, { signal });

  sashFwd10Btn?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!isActive()) return;
    const dur = getEffectiveDuration();
    if (dur > 0) seekRatio(Math.min(1, Math.max(0, (getCurrentPlaybackSec() + 10) / dur)));
  }, { signal });

  sashRows[0]?.addEventListener('click', (e) => {
    if (e.target?.closest('.p5-sash-mini-btn') || !isActive()) return;
    e.stopPropagation();
    if (!state.file && !state.timeline) {
      nativePickBtn?.click();
    } else {
      togglePlayPause();
    }
  }, { signal });

  // Row 1: Cycle Valve Mode (静默 -> 底噪 -> 聚焦 -> 全曲)
  sashRows[1]?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!isActive()) return;
    const curMode = state.config?.mode || 'focus';
    const nextMode = VALVE_ORDER[(VALVE_ORDER.indexOf(curMode) + 1) % VALVE_ORDER.length];
    const modeBtn = panel.querySelector(`.st-music-sounddeck-action-bar [data-mode="${nextMode}"]`);
    modeBtn?.click();
  }, { signal });

  // Row 2: Toggle Skewed White Cut-Paper Sub-Ribbon ("音律装填")
  function toggleSashTools(forceVal) {
    sashToolsOpen = typeof forceVal === 'boolean' ? forceVal : !sashToolsOpen;
    if (sashSubstrip) sashSubstrip.hidden = !sashToolsOpen;
    if (sashToolsSub) sashToolsSub.textContent = sashToolsOpen ? '收起 ▴' : '导入/库 ▾';
    setSashRowActive(sashToolsOpen ? 2 : 0);
  }

  sashRows[2]?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isActive()) toggleSashTools();
  }, { signal });

  sashSubstrip?.querySelectorAll('[data-p5-sash-act]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!isActive()) return;
      const act = btn.getAttribute('data-p5-sash-act');
      if (act === 'pick') nativePickBtn?.click();
      else if (act === 'analyze') nativeAnalyzeBtn?.click();
      else if (act === 'reanalyze') nativeReanalyzeBtn?.click();
      else if (act === 'bindlib') nativeBindLibBtn?.click();
      else if (act === 'inst') nativeInstBtn?.click();
    }, { signal });
  });

  // Row 3: Volume drag / wheel / mute + Segment Autopause toggle
  sashAutopauseBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isActive()) nativeAutopauseBtn?.click();
  }, { signal });

  if (sashRows[3]) {
    let draggingVol = false;
    const applyVolFromPointer = (ev) => {
      if (typeof setVolumeRatio !== 'function') return;
      const r = sashRows[3].getBoundingClientRect();
      const usableW = r.width * 0.66;
      if (usableW <= 4) return;
      const ratio = Math.min(1, Math.max(0, (ev.clientX - r.left) / usableW));
      setVolumeRatio(ratio);
    };
    sashRows[3].addEventListener('pointerdown', (e) => {
      if (!isActive() || e.target?.closest('[data-p5-sash="autopause"]') || (e.button !== undefined && e.button !== 0)) return;
      e.stopPropagation();
      draggingVol = true;
      try { sashRows[3].setPointerCapture(e.pointerId); } catch {}
      applyVolFromPointer(e);
    }, { signal });
    sashRows[3].addEventListener('pointermove', (e) => {
      if (!draggingVol) return;
      e.preventDefault();
      applyVolFromPointer(e);
    }, { signal });
    const endVolDrag = (e) => {
      if (!draggingVol) return;
      draggingVol = false;
      try { sashRows[3].releasePointerCapture(e.pointerId); } catch {}
    };
    sashRows[3].addEventListener('pointerup', endVolDrag, { signal });
    sashRows[3].addEventListener('pointercancel', endVolDrag, { signal });
    sashRows[3].addEventListener('dblclick', (e) => {
      if (e.target?.closest('[data-p5-sash="autopause"]') || !isActive()) return;
      e.stopPropagation();
      nativeMuteBtn?.click();
    }, { signal });
    sashRows[3].addEventListener('wheel', (e) => {
      if (!isActive() || typeof setVolumeRatio !== 'function' || typeof getVolumeInfo !== 'function') return;
      e.preventDefault();
      e.stopPropagation();
      const curV = getVolumeInfo();
      const base = curV.muted ? 0 : curV.vol;
      setVolumeRatio(base + (e.deltaY < 0 ? 0.05 : -0.05));
    }, { passive: false, signal });
  }

  // Forward audio drag-and-drop on playerPane to nativeDropzone
  if (playerPane && nativeDropzone) {
    playerPane.addEventListener('dragover', (e) => {
      if (!isActive()) return;
      e.preventDefault();
      sashRoot?.classList.add('is-dragover');
    }, { signal });
    playerPane.addEventListener('dragleave', () => {
      sashRoot?.classList.remove('is-dragover');
    }, { signal });
    playerPane.addEventListener('drop', (e) => {
      if (!isActive()) return;
      e.preventDefault();
      sashRoot?.classList.remove('is-dragover');
      const dt = e.dataTransfer;
      if (dt && dt.files && dt.files.length) {
        const dropEv = new hostWin.DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: dt });
        nativeDropzone.dispatchEvent(dropEv);
      }
    }, { signal });
  }

  function setLoreMode(nextMode) {
    loreMode = nextMode === 'prompt' ? 'prompt' : 'wb';
    panel.dataset.p5Lore = loreMode;
    loreTabBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.p5LoreBtn === loreMode));
  }

  const lorePeekBtn = panel.querySelector('.p5-lore-peek-btn');
  function toggleLorePeek(forceVal) {
    const next = typeof forceVal === 'boolean' ? forceVal : panel.dataset.p5LorePeek !== '1';
    panel.dataset.p5LorePeek = next ? '1' : '0';
    lorePeekBtn?.classList.toggle('is-active', next);
  }
  lorePeekBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleLorePeek();
  }, { signal });

  loreTabBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (panel.dataset.p5LorePeek === '1') toggleLorePeek(false);
      setLoreMode(btn.dataset.p5LoreBtn);
    }, { signal });
  });

  function updatePalmSelection(idx) {
    selectedIdx = ((idx % PALM_COMMANDS.length) + PALM_COMMANDS.length) % PALM_COMMANDS.length;
    const cmd = PALM_COMMANDS[selectedIdx];
    palmBtns.forEach((b, i) => b.classList.toggle('is-selected', i === selectedIdx));
    if (cmdSubPill) cmdSubPill.textContent = cmd.desc;

    if (cmd.num === '01') {
      numPatchImg.style.display = 'none';
    } else if (numUrls[cmd.num]) {
      if (numPatchImg.getAttribute('data-num') !== cmd.num) {
        numPatchImg.setAttribute('data-num', cmd.num);
        numPatchImg.src = numUrls[cmd.num];
      }
      numPatchImg.style.display = 'block';
    }

    const targetBtn = palmBtns[selectedIdx];
    if (targetBtn && palmStack && palmCursor) {
      const sRect = palmStack.getBoundingClientRect();
      const bRect = targetBtn.getBoundingClientRect();
      if (sRect.width > 0 && bRect.width > 0) {
        const dx = bRect.left - sRect.left - 8;
        const dy = bRect.top - sRect.top - 2;
        palmCursor.style.width = `${Math.round(bRect.width + 18)}px`;
        palmCursor.style.height = `${Math.round(bRect.height + 6)}px`;
        palmCursor.style.transform = `translate(${Math.round(dx)}px, ${Math.round(dy)}px)`;
      }
    }
  }

  function stopTransition() {
    if (trAnimId) {
      hostWin.cancelAnimationFrame(trAnimId);
      trAnimId = 0;
    }
    trBusy = false;
    if (trCanvas.classList.contains('is-playing')) {
      trCanvas.classList.remove('is-playing');
    }
    if (panel.classList.contains('is-p5-tr')) {
      panel.classList.remove('is-p5-tr');
    }
  }

  function playTransition(sheetKey, reverse, targetScene) {
    if (trBusy) stopTransition();
    const sheet = trSheets.get(sheetKey);
    if (SUB_PLATES[targetScene]) {
      if (targetScene === 'player') {
        applyPlayerPlateImmediate();
      } else {
        subPlateImg.setAttribute('data-plate', targetScene);
        subPlateImg.src = asset(SUB_PLATES[targetScene]);
      }
      if (state.activeTab !== targetScene) switchTab(targetScene);
    }
    if (isMobileSns() || !sheet || !sheet.complete || !sheet.naturalWidth || reduced.matches) {
      setScene(targetScene);
      return;
    }

    trBusy = true;
    const totalFrames = 9;
    const fw = Math.round(sheet.naturalWidth / 3);
    const fh = Math.round(sheet.naturalHeight / 3);
    const frameDurMs = 24;
    let startTs = 0;
    let switchedScene = false;

    const drawFrame = (fIdx) => {
      const col = fIdx % 3;
      const row = Math.floor(fIdx / 3);
      trCtx.clearRect(0, 0, 960, 540);
      trCtx.drawImage(sheet, col * fw, row * fh, fw, fh, 0, 0, 960, 540);
    };

    drawFrame(reverse ? totalFrames - 1 : 0);
    panel.classList.add('is-p5-tr');
    trCanvas.classList.add('is-playing');

    const step = (ts) => {
      if (disposed || signal.aborted) {
        stopTransition();
        return;
      }
      if (!startTs) startTs = ts;
      const rawStep = Math.floor((ts - startTs) / frameDurMs);
      if (rawStep >= 4 && !switchedScene) {
        switchedScene = true;
        setScene(targetScene);
      }
      if (rawStep >= totalFrames) {
        if (!switchedScene) setScene(targetScene);
        stopTransition();
        return;
      }
      const frameIdx = reverse ? totalFrames - 1 - rawStep : rawStep;
      drawFrame(frameIdx);
      trAnimId = hostWin.requestAnimationFrame(step);
    };

    trAnimId = hostWin.requestAnimationFrame(step);
  }

  function playEquipPoseTransition(reverseToPre) {
    if (trBusy) stopTransition();
    const sheet = trSheets.get('tr_equip_play');
    if (isMobileSns() || !sheet || !sheet.complete || !sheet.naturalWidth || reduced.matches || !panel.classList.contains('open')) {
      applyPlayerPlateImmediate();
      return;
    }

    trBusy = true;
    const totalFrames = 9;
    const fw = Math.round(sheet.naturalWidth / 3);
    const fh = Math.round(sheet.naturalHeight / 3);
    const frameDurMs = 22;
    let startTs = 0;
    let swappedPlate = false;

    const drawFrame = (fIdx) => {
      const col = fIdx % 3;
      const row = Math.floor(fIdx / 3);
      trCtx.clearRect(0, 0, 960, 540);
      trCtx.drawImage(sheet, col * fw, row * fh, fw, fh, 0, 0, 960, 540);
    };

    drawFrame(reverseToPre ? totalFrames - 1 : 0);
    trCanvas.classList.add('is-playing');

    const step = (ts) => {
      if (disposed || signal.aborted || currentScene !== 'player') {
        applyPlayerPlateImmediate();
        stopTransition();
        return;
      }
      if (!startTs) startTs = ts;
      const rawStep = Math.floor((ts - startTs) / frameDurMs);
      if (rawStep >= 4 && !swappedPlate) {
        swappedPlate = true;
        applyPlayerPlateImmediate();
      }
      if (rawStep >= totalFrames) {
        if (!swappedPlate) applyPlayerPlateImmediate();
        stopTransition();
        return;
      }
      const frameIdx = reverseToPre ? totalFrames - 1 - rawStep : rawStep;
      drawFrame(frameIdx);
      trAnimId = hostWin.requestAnimationFrame(step);
    };

    trAnimId = hostWin.requestAnimationFrame(step);
  }

  startSpot.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!isActive()) return;
    playTransition('tr_open', false, 'main');
  }, { signal });

  palmBtns.forEach((btn, idx) => {
    btn.addEventListener('pointerenter', () => {
      if (isActive() && currentScene === 'main') updatePalmSelection(idx);
    }, { signal });
    btn.addEventListener('focus', () => {
      if (isActive() && currentScene === 'main') updatePalmSelection(idx);
    }, { signal });
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!isActive()) return;
      updatePalmSelection(idx);
      const cmd = PALM_COMMANDS[idx];
      if (cmd.tab === 'skins') {
        skinBtn?.click();
        return;
      }
      playTransition(cmd.tr, false, cmd.tab);
    }, { signal });
  });

  wristBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isActive()) togglePlayPause();
  }, { signal });

  backNavBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!isActive()) return;
    if (SUB_TR[currentScene]) {
      playTransition(SUB_TR[currentScene], true, 'main');
    } else {
      setScene('main');
    }
  }, { signal });

  startNavBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!isActive()) return;
    playTransition('tr_open', true, 'start');
  }, { signal });

  hostDoc.addEventListener('keydown', (e) => {
    if (!isActive() || !panel.classList.contains('open')) return;
    if (skinOverlay && skinOverlay.classList.contains('open')) return;
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable) {
      if (e.key === 'Escape' && e.target === p5SearchInput) {
        p5SearchInput.blur();
      }
      return;
    }

    if (currentScene === 'start') {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        playTransition('tr_open', false, 'main');
      } else if (e.key === 'Escape') {
        e.preventDefault();
        panel.classList.remove('open');
      }
      return;
    }

    if (currentScene === 'main') {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        updatePalmSelection(selectedIdx + 1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        updatePalmSelection(selectedIdx - 1);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        palmBtns[selectedIdx]?.click();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        panel.classList.remove('open');
      }
      return;
    }

    if (currentScene === 'library') {
      if ((e.key === 'q' || e.key === 'Q' || e.key === 'PageUp') && libSnap.setPage) {
        e.preventDefault();
        libSnap.setPage(libSnap.page - 1);
        return;
      }
      if ((e.key === 'e' || e.key === 'E' || e.key === 'PageDown') && libSnap.setPage) {
        e.preventDefault();
        libSnap.setPage(libSnap.page + 1);
        return;
      }
      if (e.key === 'ArrowDown' && libSnap.items.length) {
        e.preventDefault();
        const curI = libSnap.items.findIndex((it) => it.hash === selectedLibHash);
        const nextI = curI < libSnap.items.length - 1 ? curI + 1 : 0;
        selectedLibHash = libSnap.items[nextI].hash;
        syncSelectedSlotUI();
        return;
      }
      if (e.key === 'ArrowUp' && libSnap.items.length) {
        e.preventDefault();
        const curI = libSnap.items.findIndex((it) => it.hash === selectedLibHash);
        const prevI = curI > 0 ? curI - 1 : libSnap.items.length - 1;
        selectedLibHash = libSnap.items[prevI].hash;
        syncSelectedSlotUI();
        return;
      }
      if (e.key === 'Enter' && selectedLibHash) {
        e.preventDefault();
        triggerSelectedCardAction('[data-lib-load]');
        return;
      }
    }

    if (e.key === 'c' || e.key === 'C') {
      e.preventDefault();
      backNavBtn.click();
    } else if (currentScene === 'lore' && (e.key === 'q' || e.key === 'Q')) {
      e.preventDefault();
      if (panel.dataset.p5LorePeek === '1') toggleLorePeek(false);
      setLoreMode('wb');
    } else if (currentScene === 'lore' && (e.key === 'e' || e.key === 'E')) {
      e.preventDefault();
      if (panel.dataset.p5LorePeek === '1') toggleLorePeek(false);
      setLoreMode('prompt');
    } else if (currentScene === 'lore' && (e.key === 'v' || e.key === 'V')) {
      e.preventDefault();
      toggleLorePeek();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      panel.classList.remove('open');
    }
  }, { signal });

  function flipCard() {
    if (!isActive() || flipping) return;
    clearSingleTapTimer();
    const now = Date.now();
    if (now - lastFlipAt < 340) return;
    lastFlipAt = now;

    const afterToggle = () => {
      if (fwActor.classList.contains('is-flipped')) {
        if (lastSyncSnapshot) renderFwRansomFrame(getCurrentPlaybackSec(), lastSyncSnapshot, true);
        if (equipPlaying) scheduleBallisticRaf();
      }
    };
    if (reduced.matches) {
      fwActor.classList.toggle('is-flipped');
      afterToggle();
      return;
    }
    flipping = true;
    fwActor.classList.remove('flipping-in');
    fwActor.classList.add('flipping-out');
    hostWin.setTimeout(() => {
      if (disposed || signal.aborted) return;
      fwActor.classList.toggle('is-flipped');
      afterToggle();
      fwActor.classList.remove('flipping-out');
      fwActor.classList.add('flipping-in');
      hostWin.setTimeout(() => {
        fwActor.classList.remove('flipping-in');
        flipping = false;
      }, 220);
    }, 150);
  }

  fwActor.addEventListener('dblclick', (e) => {
    if (e.target?.closest('.p5fw-act')) return;
    e.preventDefault();
    e.stopPropagation();
    clearSingleTapTimer();
    lastTapAt = 0;
    flipCard();
  }, { signal });

  function onCardTap() {
    if (!isActive()) return;
    const now = Date.now();
    const dt = now - lastTapAt;
    if (dt >= 35 && dt <= 260) {
      clearSingleTapTimer();
      lastTapAt = 0;
      flipCard();
      return;
    }
    lastTapAt = now;
    clearSingleTapTimer();
    singleTapTimer = hostWin.setTimeout(() => {
      singleTapTimer = 0;
      if (isActive() && Date.now() - lastFlipAt > 300) {
        triggerToggleTap();
      }
    }, 235);
  }

  function action(el, clientX) {
    if (!isActive() || !el) return;
    const act = el.dataset.p5fwAct;
    if (act === 'play') {
      togglePlayPause();
    } else if (act === 'back10') {
      const dur = getEffectiveDuration();
      if (dur > 0) seekRatio(Math.min(1, Math.max(0, (getCurrentPlaybackSec() - 10) / dur)));
    } else if (act === 'fwd10') {
      const dur = getEffectiveDuration();
      if (dur > 0) seekRatio(Math.min(1, Math.max(0, (getCurrentPlaybackSec() + 10) / dur)));
    } else if (act === 'seek') {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && getEffectiveDuration() > 0) {
        const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
        seekRatio(ratio);
      }
    }
  }

  const RANSOM_ROTS = ['-3.8deg', '2.6deg', '-1.9deg', '3.4deg', '-2.9deg', '1.7deg', '3.9deg', '-1.5deg'];
  const RANSOM_DYS = ['-1.4px', '1.1px', '-0.7px', '1.5px', '0.4px', '-1.1px'];
  const COMPACT_RE = /^[\u3040-\u309f的了着吧呢啊吗哦呀之与及]$/u;
  const PUNC_RE = /^[-·—–/×&!！?？。、，,.~～:：]+$/u;
  const CJK_CHAR_RE = /[\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff\uac00-\ud7af]/u;

  function hashRansomSeed(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h >>> 0;
  }

  function classifyTileKind(txt) {
    if (PUNC_RE.test(txt)) return 'punc';
    if (COMPACT_RE.test(txt) || (/^[a-z]{1,2}$/.test(txt))) return 'compact';
    return 'tall';
  }

  function splitTitleToRansomTokens(rawTitle) {
    let clean = String(rawTitle || 'Take Your Heart')
      .replace(/\.(mp3|flac|wav|m4a|ogg|opus|aac)$/i, '')
      .trim() || 'Take Your Heart';
    if (Array.from(clean).length > 15) {
      const stripped = clean.replace(/\s*[([（【][^)\]）】]{2,}[)\]）】]\s*$/u, '').trim();
      if (stripped.length >= 3) clean = stripped;
    }
    if (clean === 'Take Your Heart') {
      return [
        { text: 'TA', gap: false }, { text: 'K', gap: false }, { text: 'E', gap: true },
        { text: 'YO', gap: false }, { text: 'u', gap: false }, { text: 'R', gap: true },
        { text: 'h', gap: false }, { text: 'ea', gap: false }, { text: 'RT', gap: false },
      ];
    }
    const hasCjk = CJK_CHAR_RE.test(clean);
    const tokens = [];
    if (!hasCjk) {
      const words = clean.split(/\s+/).filter(Boolean);
      const shortEnoughToSplit = clean.length <= 15 && words.length <= 3;
      words.forEach((w, wIdx) => {
        const isLastW = wIdx === words.length - 1;
        if (shortEnoughToSplit && w.length >= 3) {
          const mid = Math.ceil(w.length / 2);
          tokens.push({ text: w.slice(0, mid), gap: false });
          tokens.push({ text: w.slice(mid), gap: !isLastW });
        } else {
          tokens.push({ text: w, gap: !isLastW });
        }
      });
    } else {
      const re = /[\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff\uac00-\ud7af]|[A-Za-z0-9']+|[\-·—–/×&!！?？。、]+/gu;
      const matches = clean.match(re) || Array.from(clean);
      matches.forEach((m, idx) => {
        const norm = m === '-' ? '–' : m;
        const nextM = matches[idx + 1] || '';
        const needGap = /^[A-Za-z0-9']+$/.test(norm) && /^[A-Za-z0-9']+$/.test(nextM);
        tokens.push({ text: norm, gap: needGap });
      });
    }
    if (tokens.length > 13) {
      const merged = [];
      for (let i = 0; i < tokens.length; i++) {
        if (merged.length >= 12) {
          merged.push({ text: '…', gap: false });
          break;
        }
        const curT = tokens[i];
        const nxtT = tokens[i + 1];
        if (
          nxtT &&
          !curT.gap &&
          Array.from(curT.text).length === 1 &&
          Array.from(nxtT.text).length === 1 &&
          CJK_CHAR_RE.test(curT.text) &&
          CJK_CHAR_RE.test(nxtT.text) &&
          (tokens.length - i + merged.length > 12)
        ) {
          merged.push({ text: curT.text + nxtT.text, gap: nxtT.gap });
          i++;
        } else {
          merged.push(curT);
        }
      }
      return merged;
    }
    return tokens;
  }

  function splitLyricToRansomTokens(rawLine) {
    const clean = String(rawLine || '').trim();
    if (!clean) return [{ text: '♪', weight: 1, gap: false }];
    const hasCjk = CJK_CHAR_RE.test(clean);
    const rawTokens = [];
    if (!hasCjk) {
      const words = clean.split(/\s+/).filter(Boolean);
      const splitSyllables = clean.length <= 28 && words.length <= 7;
      words.forEach((w, wIdx) => {
        const isLast = wIdx === words.length - 1;
        const pm = w.match(/^(.+?)([!?,.;:]+)$/);
        const core = pm ? pm[1] : w;
        const punc = pm ? pm[2] : '';
        if (splitSyllables && core.length >= 4) {
          const cut = Math.ceil(core.length / 2);
          rawTokens.push({ text: core.slice(0, cut), weight: cut, gap: false });
          rawTokens.push({ text: core.slice(cut), weight: core.length - cut, gap: !punc && !isLast });
        } else {
          rawTokens.push({ text: core, weight: Math.max(1, core.length), gap: !punc && !isLast });
        }
        if (punc) {
          rawTokens.push({ text: punc, weight: 0.4, gap: !isLast });
        }
      });
    } else {
      const chars = Array.from(clean);
      for (let i = 0; i < chars.length; i++) {
        const ch = chars[i];
        if (/\s/.test(ch)) {
          if (rawTokens.length) rawTokens[rawTokens.length - 1].gap = true;
          continue;
        }
        if (/[A-Za-z0-9']/.test(ch)) {
          let j = i + 1;
          while (j < chars.length && /[A-Za-z0-9']/.test(chars[j])) j++;
          const word = chars.slice(i, j).join('');
          i = j - 1;
          if (word.length >= 5 && chars.length <= 22) {
            const cut = Math.ceil(word.length / 2);
            rawTokens.push({ text: word.slice(0, cut), weight: cut * 0.65, gap: false });
            rawTokens.push({ text: word.slice(cut), weight: (word.length - cut) * 0.65, gap: false });
          } else {
            rawTokens.push({ text: word, weight: Math.max(1, word.length * 0.65), gap: false });
          }
        } else {
          const norm = ch === '-' ? '–' : ch;
          const isP = PUNC_RE.test(norm);
          rawTokens.push({ text: norm, weight: isP ? 0.38 : 1, gap: false });
        }
      }
    }

    if (rawTokens.length > 22) {
      const compact = [];
      for (let i = 0; i < rawTokens.length; i++) {
        const a = rawTokens[i];
        const b = rawTokens[i + 1];
        if (
          b &&
          !a.gap &&
          Array.from(a.text).length === 1 &&
          Array.from(b.text).length === 1 &&
          !PUNC_RE.test(a.text) &&
          !PUNC_RE.test(b.text) &&
          (rawTokens.length - i + compact.length > 19)
        ) {
          compact.push({ text: a.text + b.text, weight: a.weight + b.weight, gap: b.gap });
          i++;
        } else {
          compact.push(a);
        }
      }
      return compact.slice(0, 22);
    }
    return rawTokens;
  }

  function buildRansomTilesMarkup(tokens, clsPrefix, seedStr, litAll = false) {
    const baseSeed = hashRansomSeed(seedStr);
    let prevSw = -1;
    return tokens.map((tk, idx) => {
      const h = (baseSeed + Math.imul(idx + 1, 2654435761) + tk.text.charCodeAt(0) * 97) >>> 0;
      let sw = h % 5;
      if (sw === prevSw) sw = (sw + 1 + ((h >>> 4) % 3)) % 5;
      prevSw = sw;
      const fn = ((h >>> 3) & 1) ? 'serif' : 'sans';
      const rot = RANSOM_ROTS[(h >>> 5) % RANSOM_ROTS.length];
      const dy = RANSOM_DYS[(h >>> 8) % RANSOM_DYS.length];
      const kind = classifyTileKind(tk.text);
      const gapCls = tk.gap ? ' is-wgap' : '';
      const litCls = litAll ? ' is-sung' : '';
      return `<span class="${clsPrefix}${gapCls}${litCls}" data-sw="${sw}" data-fn="${fn}" data-kind="${kind}" style="--r:${rot};--dy:${dy}">${escapeText(tk.text)}</span>`;
    }).join('');
  }

  function syncFwSongHeadline(cleanTitle) {
    if (!fwRansomHead || cleanTitle === lastFwTitleRaw) return;
    lastFwTitleRaw = cleanTitle;
    const tokens = splitTitleToRansomTokens(cleanTitle);
    fwRansomHead.classList.toggle('is-lg', tokens.length <= 7);
    fwRansomHead.classList.toggle('is-md', tokens.length >= 8 && tokens.length <= 10);
    fwRansomHead.classList.toggle('is-sm', tokens.length >= 11);
    fwRansomHead.title = cleanTitle;
    fwRansomHead.innerHTML = buildRansomTilesMarkup(tokens, 'p5fw-rt p5fw-ht', `H:${cleanTitle}`, true);
  }

  function mountFwLyricSentence(cueKey, text, litAll = false) {
    if (!fwRansomLine || cueKey === lastFwCueKey) return;
    lastFwCueKey = cueKey;
    const tokens = splitLyricToRansomTokens(text);
    const count = tokens.length;
    fwRansomLine.classList.toggle('is-lg', count <= 8);
    fwRansomLine.classList.toggle('is-md', count >= 9 && count <= 15);
    fwRansomLine.classList.toggle('is-sm', count >= 16);
    fwRansomLine.innerHTML = buildRansomTilesMarkup(tokens, 'p5fw-rt p5fw-lt', `L:${cueKey}:${text}`, litAll);

    const els = Array.from(fwRansomLine.querySelectorAll('.p5fw-lt'));
    const totalW = tokens.reduce((acc, t) => acc + (t.weight || 1), 0) || 1;
    let acc = 0;
    fwActiveTileRanges = els.map((el, i) => {
      const w = tokens[i]?.weight || 1;
      const startPct = (acc / totalW) * 100;
      acc += w;
      const endPct = (acc / totalW) * 100;
      return { el, startPct, endPct };
    });

    if (!reduced.matches) {
      fwRansomLine.classList.remove('is-slap');
      void fwRansomLine.offsetWidth;
      fwRansomLine.classList.add('is-slap');
    }
  }

  function applyFwKaraokeProgress(kPct) {
    if (!fwActiveTileRanges.length) return;
    for (let i = 0; i < fwActiveTileRanges.length; i++) {
      const { el, startPct, endPct } = fwActiveTileRanges[i];
      const sung = kPct >= endPct || kPct >= 99.6;
      const cur = !sung && kPct > startPct && kPct > 0.15;
      if (el.classList.contains('is-sung') !== sung) el.classList.toggle('is-sung', sung);
      if (el.classList.contains('is-cur') !== cur) el.classList.toggle('is-cur', cur);
    }
  }

  function renderFwRansomFrame(curSec, snap, forceSnap = false) {
    if (!fwRansomLine) return;
    const { loaded, dur, timeline, playing } = snap || {};
    if (forceSnap) lastFwCueKey = '';

    if (fwRTime) {
      const tVal = (loaded || dur > 0) ? formatTime(curSec) : '待命';
      if (fwRTime.textContent !== tVal) fwRTime.textContent = tVal;
    }

    if (!timeline || !Array.isArray(timeline.segments) || !timeline.segments.length) {
      if (!loaded) {
        mountFwLyricSentence('standby:idle', '单击展开主菜单 双击翻回背面', true);
      } else {
        mountFwLyricSentence(`standby:loaded:${playing ? 1 : 0}`, playing ? '音律播放中 等待解析词轴' : '已装填音频 等待解析词轴', false);
        const pct = dur > 0 ? Math.min(100, Math.max(0, (curSec / dur) * 100)) : 0;
        applyFwKaraokeProgress(pct);
      }
      return;
    }

    if (!ballisticCues.length) {
      const lockLabel = ballisticNextLocked ? `待推进至 ${formatTime(ballisticNextLocked.start)} 解锁` : '未播段落锁定保护中';
      mountFwLyricSentence(`locked:${lockLabel}`, lockLabel, true);
      return;
    }

    let activeIdx = 0;
    for (let i = 0; i < ballisticCues.length; i++) {
      if (curSec >= ballisticCues[i].start - 0.03) activeIdx = i;
      else break;
    }
    const curCue = ballisticCues[activeIdx];
    mountFwLyricSentence(`${lastBallisticKey}#${activeIdx}`, curCue.text, false);

    const span = Math.max(0.25, curCue.end - curCue.start);
    const kPct = Math.min(100, Math.max(0, ((curSec - curCue.start) / span) * 100));
    applyFwKaraokeProgress(kPct);
  }

  const MODE_LABELS = {
    mute: '静默模式',
    ambient: '底噪伴奏',
    focus: '聚焦聆听',
    full: '全曲发送',
  };

  function wrapKcChars(str) {
    return Array.from(String(str || '')).map((ch) => `<i class="p5-kc">${escapeText(ch)}</i>`).join('');
  }

  function splitRansomHtml(rawLine, isSpecial = false) {
    const clean = String(rawLine || '').trim();
    if (!clean) return '♪ <span class="p5-bs-ransom"><i class="p5-kc">S</i><i class="p5-kc">T</i><i class="p5-kc">A</i><i class="p5-kc">G</i><i class="p5-kc">E</i></span>';
    if (isSpecial) {
      return wrapKcChars(clean);
    }
    const m = clean.match(/^(.*?)([！!？?。…～~]+)?$/u);
    const body = (m && m[1] ? m[1] : clean).trim();
    const tailPunc = (m && m[2]) ? m[2] : '';
    if (!body) return wrapKcChars(clean);

    if (/[A-Za-z]/.test(body) && /\s/.test(body) && !/[\u4e00-\u9fff\u3040-\u30ff]/.test(body.slice(-6))) {
      const words = body.split(/\s+/);
      if (words.length <= 2) {
        return `<span class="p5-bs-ransom">${wrapKcChars(body)}</span>${wrapKcChars(tailPunc)}`;
      }
      const cutCount = words[words.length - 1].length <= 3 && words.length >= 3 ? 2 : 1;
      const pre = words.slice(0, words.length - cutCount).join(' ') + ' ';
      const focus = words.slice(words.length - cutCount).join(' ');
      return `${wrapKcChars(pre)}<span class="p5-bs-ransom">${wrapKcChars(focus)}</span>${wrapKcChars(tailPunc)}`;
    }

    const chars = Array.from(body);
    if (chars.length <= 4) {
      return `<span class="p5-bs-ransom">${wrapKcChars(body)}</span>${wrapKcChars(tailPunc)}`;
    }
    const take = chars.length >= 10 ? 4 : (chars.length >= 7 ? 3 : 2);
    const preStr = chars.slice(0, chars.length - take).join('');
    const focusStr = chars.slice(chars.length - take).join('');
    return `${wrapKcChars(preStr)}<span class="p5-bs-ransom">${wrapKcChars(focusStr)}</span>${wrapKcChars(tailPunc)}`;
  }

  let activeKcSpans = [];
  let activeRansomEl = null;

  function applyKaraokeProgress(kPct) {
    if (!p5BsHero) return;
    p5BsHero.style.setProperty('--p5-k-pct', `${kPct.toFixed(2)}%`);
    const total = activeKcSpans.length;
    if (!total) return;
    const exactPos = (kPct / 100) * total;
    const fullCount = Math.floor(exactPos);
    for (let i = 0; i < total; i++) {
      const sp = activeKcSpans[i];
      const sung = i < fullCount;
      const cur = i === fullCount && kPct > 0 && kPct < 100;
      if (sp.classList.contains('is-sung') !== sung) sp.classList.toggle('is-sung', sung);
      if (sp.classList.contains('is-cur') !== cur) sp.classList.toggle('is-cur', cur);
    }
    if (activeRansomEl) {
      const firstInRansom = activeRansomEl.querySelector('.p5-kc');
      const lit = Boolean(firstInRansom && (firstInRansom.classList.contains('is-sung') || firstInRansom.classList.contains('is-cur')));
      if (activeRansomEl.classList.contains('is-lit') !== lit) {
        activeRansomEl.classList.toggle('is-lit', lit);
      }
    }
  }

  function buildBallisticCueList(timeline, curSec, mode) {
    if (!timeline || !Array.isArray(timeline.segments) || !timeline.segments.length) {
      return { cues: [], nextLocked: null };
    }
    const cues = [];
    let nextLocked = null;
    const fullMode = mode === 'full';

    timeline.segments.forEach((seg, segIdx) => {
      const segStart = Number(seg.start_sec) || 0;
      const segEnd = Math.max(segStart + 0.5, Number(seg.end_sec) || (segStart + 4));
      const locked = !fullMode && segStart > Math.floor(curSec) + 0.05;
      const segCode = `SEG ${String(segIdx + 1).padStart(2, '0')} // ${seg.label || '段落'}`;
      const cueMood = seg.mood || seg.scene_cue || seg.vibe || seg.label || '音律同步推进中';

      if (locked) {
        if (!nextLocked) {
          nextLocked = { start: segStart, label: seg.label || `段落 ${segIdx + 1}` };
        }
        return;
      }

      if (Array.isArray(seg.lines) && seg.lines.length) {
        seg.lines.forEach((ln) => {
          const txt = String(ln.text || '').trim();
          if (!txt) return;
          cues.push({
            start: Number(ln.start_sec) || segStart,
            end: Math.max((Number(ln.start_sec) || segStart) + 0.25, Number(ln.end_sec) || segEnd),
            text: txt,
            segCode,
            mood: cueMood,
            special: false,
          });
        });
        return;
      }

      const raw = String(seg.lyrics || '').trim();
      if (!raw) {
        cues.push({
          start: segStart,
          end: segEnd,
          text: `♪ ${seg.label || '器乐演奏'}${seg.mood ? ' · ' + seg.mood : ''}`,
          segCode,
          mood: timeline.is_instrumental ? '纯音乐氛围注入中' : cueMood,
          special: true,
        });
        return;
      }

      const rawRows = raw.split(/\r?\n+/).map((s) => s.trim()).filter(Boolean);
      const lrcParsed = [];
      let allLrc = rawRows.length > 0;
      for (const r of rawRows) {
        const lm = r.match(/^\[(\d{1,2}):(\d{2}(?:\.\d+)?)\]\s*(.*)$/);
        if (lm && lm[3].trim()) {
          lrcParsed.push({
            t: Number(lm[1]) * 60 + Number(lm[2]),
            text: lm[3].trim(),
          });
        } else {
          allLrc = false;
          break;
        }
      }

      if (allLrc && lrcParsed.length) {
        lrcParsed.forEach((item, idx) => {
          const nextT = idx + 1 < lrcParsed.length ? lrcParsed[idx + 1].t : segEnd;
          cues.push({
            start: item.t,
            end: Math.max(item.t + 0.28, nextT),
            text: item.text,
            segCode,
            mood: cueMood,
            special: false,
          });
        });
        return;
      }

      // Weighted character + punctuation pause duration (matching alive1000 director.js toLines)
      const weights = rawRows.map((rowTxt) => {
        const cleanRow = rowTxt.replace(/^\[\d{1,2}:\d{2}(?:\.\d+)?\]\s*/, '');
        return Math.max(1, Array.from(cleanRow).reduce((acc, ch) => acc + (/[，。！？、；,.!?;—～~]/.test(ch) ? 2.2 : 1), 0));
      });
      const totalW = weights.reduce((a, b) => a + b, 0) || 1;
      const span = Math.max(0.4, segEnd - segStart);
      let accW = 0;
      rawRows.forEach((rowTxt, idx) => {
        const cleanRow = rowTxt.replace(/^\[\d{1,2}:\d{2}(?:\.\d+)?\]\s*/, '').trim();
        if (!cleanRow) return;
        const lStart = idx === 0 ? segStart : segStart + (span * accW) / totalW;
        accW += weights[idx];
        const lEnd = idx === rawRows.length - 1 ? segEnd : segStart + (span * accW) / totalW;
        cues.push({
          start: lStart,
          end: Math.max(lStart + 0.28, lEnd),
          text: cleanRow,
          segCode,
          mood: cueMood,
          special: false,
        });
      });
    });

    return { cues, nextLocked };
  }

  function renderBallisticFrame(curSec, snap, forceSnap = false) {
    if (!p5BsHero || !p5BsLineBase || !p5BsLineFill) return;
    const { loaded, dur, title, timeline, playing } = snap || {};

    if (!timeline || !Array.isArray(timeline.segments) || !timeline.segments.length) {
      if (lastBallisticActiveIdx !== -10) {
        lastBallisticActiveIdx = -10;
        const cleanT = loaded && title && title !== '未导入音频' ? title : '等待载入音律';
        const html = loaded
          ? `${escapeText(cleanT)} <span class="p5-bs-ransom">${playing ? '播放中' : '待解析'}</span>`
          : `♪ 等待导入或选曲 <span class="p5-bs-ransom">就绪待命</span>`;
        if (p5BsPrev) {
          p5BsPrev.textContent = '';
          p5BsPrev.removeAttribute('data-seek-sec');
        }
        if (p5BsKicker) p5BsKicker.textContent = loaded ? `LIVE // ${formatTime(curSec)} / ${formatTime(dur)}` : 'STAGE // EQUIP STANDBY';
        p5BsLineWrap?.classList.toggle('is-long', cleanT.length > 18);
        p5BsLineBase.innerHTML = html;
        activeKcSpans = Array.from(p5BsLineBase.querySelectorAll('.p5-kc'));
        activeRansomEl = p5BsLineBase.querySelector('.p5-bs-ransom');
        if (p5BsCueTag) {
          p5BsCueTag.textContent = loaded
            ? '点击左侧黑带「解析时间轴」开启逐句卡拉OK'
            : '在左侧人名黑带导入音频，或从「曲库」载入';
        }
        if (p5BsNext) {
          p5BsNext.innerHTML = '<span class="p5-bs-diamond">◆</span>右上角可一键切换为全屏武器区歌词';
          p5BsNext.removeAttribute('data-seek-sec');
        }
        if (p5BsLock) p5BsLock.hidden = true;
      } else if (loaded && p5BsKicker) {
        p5BsKicker.textContent = `LIVE // ${formatTime(curSec)} / ${formatTime(dur)}`;
      }
      const fallbackPct = dur > 0 ? Math.min(100, Math.max(0, (curSec / dur) * 100)) : 0;
      applyKaraokeProgress(fallbackPct);
      return;
    }

    if (!ballisticCues.length) {
      if (lastBallisticActiveIdx !== -11) {
        lastBallisticActiveIdx = -11;
        const lockHtml = `推进对话或播放至 <span class="p5-bs-ransom">${ballisticNextLocked ? formatTime(ballisticNextLocked.start) : '下一段'}</span> 解锁`;
        if (p5BsPrev) p5BsPrev.textContent = '';
        if (p5BsKicker) p5BsKicker.textContent = 'SYNC LOCK // 未播段落保护中';
        p5BsLineWrap?.classList.remove('is-long');
        p5BsLineBase.innerHTML = lockHtml;
        activeKcSpans = Array.from(p5BsLineBase.querySelectorAll('.p5-kc'));
        activeRansomEl = p5BsLineBase.querySelector('.p5-bs-ransom');
        if (p5BsCueTag) p5BsCueTag.textContent = '聚焦防剧透保护开启中';
        if (p5BsNext) p5BsNext.textContent = '';
        if (p5BsLock) p5BsLock.hidden = true;
      }
      p5BsHero.style.setProperty('--p5-k-pct', '0%');
      return;
    }

    let activeIdx = 0;
    for (let i = 0; i < ballisticCues.length; i++) {
      if (curSec >= ballisticCues[i].start - 0.03) activeIdx = i;
      else break;
    }

    const curCue = ballisticCues[activeIdx];
    const prevCue = activeIdx > 0 ? ballisticCues[activeIdx - 1] : null;
    const nextCue = activeIdx + 1 < ballisticCues.length ? ballisticCues[activeIdx + 1] : null;

    if (forceSnap || activeIdx !== lastBallisticActiveIdx) {
      lastBallisticActiveIdx = activeIdx;

      if (p5BsPrev) {
        if (prevCue) {
          p5BsPrev.textContent = `◁ ${prevCue.text}`;
          p5BsPrev.setAttribute('data-seek-sec', String(prevCue.start));
        } else {
          p5BsPrev.textContent = '';
          p5BsPrev.removeAttribute('data-seek-sec');
        }
      }

      if (p5BsKicker) {
        p5BsKicker.textContent = `✦ ${formatTime(curCue.start)} // ${curCue.segCode}`;
      }

      const lineHtml = splitRansomHtml(curCue.text, curCue.special);
      p5BsLineWrap?.classList.toggle('is-long', Array.from(curCue.text).length > 22);
      p5BsLineBase.innerHTML = lineHtml;
      activeKcSpans = Array.from(p5BsLineBase.querySelectorAll('.p5-kc'));
      activeRansomEl = p5BsLineBase.querySelector('.p5-bs-ransom');

      if (p5BsCueTag) {
        p5BsCueTag.textContent = curCue.mood;
      }

      if (p5BsNext) {
        if (nextCue) {
          p5BsNext.innerHTML = `<span class="p5-bs-diamond">◆</span>${escapeText(nextCue.text)}`;
          p5BsNext.setAttribute('data-seek-sec', String(nextCue.start));
        } else if (ballisticNextLocked) {
          p5BsNext.innerHTML = `<span class="p5-bs-diamond">◆</span>下一段 [${escapeText(ballisticNextLocked.label)}] 待推进解锁`;
          p5BsNext.removeAttribute('data-seek-sec');
        } else {
          p5BsNext.innerHTML = '<span class="p5-bs-diamond">◆</span>END OF TRACK // 曲终余韵';
          p5BsNext.removeAttribute('data-seek-sec');
        }
      }

      if (p5BsLock) {
        if (ballisticNextLocked) {
          p5BsLock.hidden = false;
          p5BsLock.textContent = `⛓ 锁链保护 @ ${formatTime(ballisticNextLocked.start)}`;
        } else {
          p5BsLock.hidden = true;
        }
      }

      if (!reduced.matches) {
        p5BsHero.classList.remove('is-snap');
        void p5BsHero.offsetWidth;
        p5BsHero.classList.add('is-snap');
      }
    }

    const span = Math.max(0.25, curCue.end - curCue.start);
    const rawPct = ((curSec - curCue.start) / span) * 100;
    const kPct = Math.min(100, Math.max(0, rawPct));
    applyKaraokeProgress(kPct);
  }

  function stopBallisticRaf() {
    if (ballisticRafId) {
      hostWin.cancelAnimationFrame(ballisticRafId);
      ballisticRafId = 0;
    }
  }

  function needsKaraokeRaf() {
    if (!isActive() || !equipPlaying) return false;
    const playerOpen = panel.classList.contains('open') && currentScene === 'player';
    const fwFrontOpen = fwActor.classList.contains('is-flipped') && !toggleBtn.classList.contains('is-docked');
    return playerOpen || fwFrontOpen;
  }

  function tickBallisticRaf() {
    ballisticRafId = 0;
    if (!needsKaraokeRaf()) return;
    const liveSec = getCurrentPlaybackSec();
    const liveDur = getEffectiveDuration();

    if (panel.classList.contains('open') && currentScene === 'player') {
      updateEdgeLaserBlade(liveSec, liveDur);
      if (lyricViewMode !== 'full' && lastSyncSnapshot) {
        renderBallisticFrame(liveSec, lastSyncSnapshot, false);
        renderMobileKaraokeFrame(liveSec, lastSyncSnapshot, false);
      }
      if (liveDur > 0 && p5mPlayProg) {
        p5mPlayProg.style.width = `${Math.min(100, Math.max(0, (liveSec / liveDur) * 100)).toFixed(1)}%`;
        if (p5mPlayTime) p5mPlayTime.textContent = `${formatTime(liveSec)} / ${formatTime(liveDur)}`;
      }
    }
    if (fwActor.classList.contains('is-flipped') && !toggleBtn.classList.contains('is-docked') && lastSyncSnapshot) {
      if (liveDur > 0) {
        toggleBtn.style.setProperty('--p5-done', `${Math.min(100, Math.max(0, (liveSec / liveDur) * 100)).toFixed(2)}%`);
      }
      renderFwRansomFrame(liveSec, lastSyncSnapshot, false);
    }
    if (needsKaraokeRaf()) {
      ballisticRafId = hostWin.requestAnimationFrame(tickBallisticRaf);
    }
  }

  function scheduleBallisticRaf() {
    if (!ballisticRafId && needsKaraokeRaf()) {
      ballisticRafId = hostWin.requestAnimationFrame(tickBallisticRaf);
    }
  }

  function sync(s) {
    if (!isActive()) return;
    ensureAssetsLoaded();

    const { playing, cur, dur, pct, loaded, title, timeline, mode } = s;
    lastSyncSnapshot = s;
    toggleBtn.style.setProperty('--p5-done', `${pct}%`);
    if (toggleBtn.classList.contains('playing') !== Boolean(playing)) toggleBtn.classList.toggle('playing', Boolean(playing));
    if (fwPlayBtn) fwPlayBtn.classList.toggle('is-playing', Boolean(playing));

    syncEquipSashMirrors(s);
    syncMobileSnsMirrors(s);

    if (p5SyncBadge) {
      const hdrTxt = (nativeHdrRight && nativeHdrRight.textContent.trim()) || MODE_LABELS[mode] || '聚焦聆听';
      if (p5SyncBadge.textContent !== hdrTxt) p5SyncBadge.textContent = hdrTxt;
    }

    const nextEquipPlaying = Boolean(playing);
    if (nextEquipPlaying !== equipPlaying) {
      equipPlaying = nextEquipPlaying;
      panel.dataset.p5Equip = equipPlaying ? 'post' : 'pre';
      updateEdgeLaserBlade(cur, dur);
      if (currentScene === 'player') {
        playEquipPoseTransition(!equipPlaying);
      }
      if (equipPlaying) scheduleBallisticRaf();
      else stopBallisticRaf();
    }

    const cleanTitle = loaded && title && title !== '未导入音频' ? title : (timeline?.song_title || 'Take Your Heart');
    syncFwSongHeadline(cleanTitle);

    const wristVal = (loaded || dur > 0) ? `${formatTime(cur)} / ${formatTime(dur)}` : 'STANDBY';
    if (wristTxt.textContent !== wristVal) wristTxt.textContent = wristVal;

    const unlockedCount = timeline?.segments
      ? (mode === 'full'
        ? timeline.segments.length
        : timeline.segments.filter((seg) => seg.start_sec <= Math.floor(cur)).length)
      : 0;
    const lyricKey = `${state.fileHash || ''}|${state.timelineVersion || 0}|${mode}|${unlockedCount}`;

    if (lyricKey !== lastBallisticKey) {
      lastBallisticKey = lyricKey;
      lastBallisticActiveIdx = -2;
      lastMobileCueIdx = -99;
      lastFwCueKey = '';
      const built = buildBallisticCueList(timeline, cur, mode);
      ballisticCues = built.cues;
      ballisticNextLocked = built.nextLocked;
    }

    if (currentScene === 'player' && lyricViewMode !== 'full') {
      renderBallisticFrame(cur, s, false);
      renderMobileKaraokeFrame(cur, s, false);
    }
    renderFwRansomFrame(cur, s, false);
    if (equipPlaying) scheduleBallisticRaf();
  }

  function notifyTabSwitched(targetTab) {
    if (!isActive()) return;
    if (currentScene !== 'start' && currentScene !== 'main' && SUB_PLATES[targetTab] && currentScene !== targetTab) {
      currentScene = targetTab;
      panel.dataset.p5Scene = targetTab;
      syncMobileSceneChrome();
      if (targetTab === 'player') {
        applyPlayerPlateImmediate();
        scheduleBallisticRaf();
      } else {
        stopBallisticRaf();
        subPlateImg.setAttribute('data-plate', targetTab);
        subPlateImg.src = asset(SUB_PLATES[targetTab]);
      }
    }
  }

  let wasP5Active = false;
  let wasPanelOpen = false;
  let wasToggleDocked = false;

  function refresh() {
    const activeNow = isActive();
    if (!activeNow) {
      if (!wasP5Active) return;
      wasP5Active = false;
      wasPanelOpen = false;
      clearSingleTapTimer();
      stopTransition();
      stopBallisticRaf();
      return;
    }
    const openNow = panel.classList.contains('open');
    const dockedNow = toggleBtn.classList.contains('is-docked');
    const entering = !wasP5Active;
    if (!entering && openNow === wasPanelOpen && dockedNow === wasToggleDocked) {
      return;
    }
    wasP5Active = true;
    wasPanelOpen = openNow;
    wasToggleDocked = dockedNow;

    ensureAssetsLoaded();
    if (!lastFwTitleRaw) syncFwSongHeadline('Take Your Heart');
    if (!lastFwCueKey) {
      renderFwRansomFrame(
        getCurrentPlaybackSec(),
        lastSyncSnapshot || { loaded: Boolean(state.file), dur: getEffectiveDuration(), timeline: state.timeline, playing: equipPlaying },
        false
      );
    }
    syncLibraryNativeMirrors();
    syncApiNativeMirrors();
    if (openNow) {
      if (currentScene === 'main') {
        hostWin.requestAnimationFrame(() => updatePalmSelection(selectedIdx));
      } else if (currentScene === 'player') {
        if (lastSyncSnapshot) renderBallisticFrame(getCurrentPlaybackSec(), lastSyncSnapshot, false);
        scheduleBallisticRaf();
      }
    } else {
      if (!fwActor.classList.contains('is-flipped') || dockedNow) {
        stopBallisticRaf();
      }
    }
    if (!dockedNow && fwActor.classList.contains('is-flipped') && equipPlaying) {
      scheduleBallisticRaf();
    }
  }

  const obs = new hostWin.MutationObserver(refresh);
  obs.observe(toggleBtn, { attributes: true, attributeFilter: ['data-theme', 'class'] });
  obs.observe(panel, { attributes: true, attributeFilter: ['data-theme', 'class'] });

  function dispose() {
    if (disposed) return;
    disposed = true;
    clearSingleTapTimer();
    stopTransition();
    stopBallisticRaf();
    startSceneDrag?.destroy?.();
    mainSceneDrag?.destroy?.();
    delete panel.dataset.p5Equip;
    delete panel.dataset.p5LrcMode;
    obs.disconnect();
    libMirrorObs.disconnect();
    svgDefs.remove();
    link.remove();
  }

  signal.addEventListener('abort', dispose, { once: true });
  refresh();

  return {
    sync,
    action,
    onCardTap,
    notifyTabSwitched,
    onLibraryRendered,
    dispose,
  };
}
