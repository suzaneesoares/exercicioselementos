  function mostrarQuadrado() {
    const blueSquare = document.createElement('div');
    blueSquare.style.cssText = 'width:200px;height:200px;background-color:blue;position:relative;margin:20px;';
    const redSquare = document.createElement('div');
    redSquare.style.cssText = 'width:100px;height:100px;background-color:red;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);';
    blueSquare.appendChild(redSquare);
    document.body.appendChild(blueSquare);
}
