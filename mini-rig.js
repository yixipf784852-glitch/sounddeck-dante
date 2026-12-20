// The seated G v2 drawing, adapted from the supplied G_source_v2 paths.
// Keep the seat and knees planted. Only the front of the face travels
// through the full pitch arc. Hair ties share the head coordinate system.
export function createMiniRig(sprite) {
    if (!sprite || !window.Path2D) return null;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 384;
    const g = canvas.getContext('2d');
    if (!g) return null;
    const ink = '#080a12', teal = '#049faf', blue = '#193a68', dark = '#081937';
    const skin = '#cda7ac', cream = '#b9b0a8';
    const fixed = new Map();
    function draw(path, fill, line = ink, width = 3) {
        if (fill) { g.fillStyle = fill; g.fill(path); }
        if (width) { g.lineWidth = width; g.strokeStyle = line; g.stroke(path); }
    }
    function shape(d, ...args) {
        if (!fixed.has(d)) fixed.set(d, new Path2D(d));
        draw(fixed.get(d), ...args);
    }
    function oval(x, y, rx, ry, color, stroke = 0) {
        g.beginPath(); g.ellipse(x,y,rx,ry,0,0,2*Math.PI);
        g.fillStyle = color; g.fill();
        if (stroke) { g.strokeStyle = ink; g.lineWidth = stroke; g.stroke(); }
    }
    function both(paint) {
        for (const side of [-1, 1]) {
            g.save();
            if (side === 1) { g.translate(1024, 0); g.scale(-1, 1); }
            paint(side);
            g.restore();
        }
    }
    function body(follow, breath) {
        shape('M449 510 Q461 589 423 627 L362 669 Q362 677 402 674 L420 681 Q511 658 603 681 L622 674 Q653 675 662 669 L600 630 Q566 578 575 509Z', dark, ink, 4);
        both(side => {
            shape('M489 529 L459 570 400 668 421 680 Q439 667 480 660 L504 579Z', blue);
            shape('M448 524 L491 529 L507 604 L473 627 L459 603Z', blue);
            shape('M475 586 L488 570 L499 579 L497 591 L489 586Z', dark, ink, 0);
            shape('M468 612 L504 599 L516 623 L491 641Z', cream);
            shape('M495 634 L510 622 Q522 633 512 660 L499 667Z', skin);
            // The shin swings from the knee. The shoe stays on the same arc.
            g.translate(480,642);
            g.rotate((side < 0 ? .029 : -.012) * follow);
            g.translate(-480,-642);
            shape('M457 643 Q455 623 469 611 L488 611 Q504 627 506 656 Q474 717 461 808 Q448 829 429 808 Q437 742 434 701 Q436 685 457 643Z', '#007792', ink, 4);
            shape('M458 643 Q457 624 469 613 L488 613 Q497 619 503 645 Q476 667 458 643Z', '#2586a2', ink, 0);
            shape('M427 787 Q419 790 406 832 L413 865 Q420 893 457 895 Q478 893 473 869 L466 836 L460 811 Q447 802 434 811Z', '#26313c', ink, 4);
            shape('M410 817 L418 855 Q425 885 453 887 Q471 888 474 876 M437 823 Q449 813 462 820 M418 801 L434 839', null, ink, 2.5);
            oval(456,869,11,7,'#989090');
        });
        g.translate(0,breath + 5 * follow);
        shape('M497 399 Q478 408 460 428 L412 513 Q443 537 500 536 L505 532 L512 480 L519 532 L524 536 Q581 537 612 513 L564 428 Q546 408 527 399Z', blue, ink, 4);
        both(() => shape('M462 429 Q476 419 498 418 L512 421 Q479 487 462 429 M445 456 Q467 468 428 485Z',dark,ink,0));
        shape('M491 399 L468 425 Q475 454 497 444 L512 422 L527 444 Q549 454 556 425 L533 399Z', cream);
        shape('M489 392 Q487 413 511 413 Q535 413 535 392Z', '#a68494');
        shape('M511 437 L496 456 L505 462 L512 446 L519 462 L528 456Z','#b40846',ink,0);
    }
    function eye(side, open, gaze, smile, look) {
        const b = 1 - Math.min(1, Math.max(0, open));
        const y = 331+13*b, z = 325+15*b, arch = 309+(44+5*smile)*b;
        const top = 'M425 '+y+' Q457 '+arch+' 489 '+z;
        if (open > .06) {
            const lower = ' Q463 '+(365-12*b)+' 437 '+(355-11*b);
            const mask = new Path2D(top+' L484 '+(353-13*b)+lower+'Z');
            draw(mask,'#cccbc7',ink,0);
            g.save(); g.clip(mask);
            const x = 460+side*(4.2+2*gaze+7*look);
            oval(x,336+3*gaze,20.2,21.8,'#069eaf',3.2);
            oval(x,336+3*gaze,8.2,9,'#111821'); oval(x+5,329+3*gaze,3.6,3.6,'#f9fcfa');
            g.restore();
            draw(new Path2D('M484 '+(353-13*b)+lower),null,ink,2.4*open);
        }
        draw(new Path2D(top),null,ink,5.4 + 1.6*open);
    }
    function head(p, dip, lag) {
        both(() => oval(414,342,21,27,skin,3));
        // Rounded jaw tucks under the cheeks while ears remain at the hinge.
        draw(new Path2D('M402 281 Q401 193 507 195 Q609 212 623 278 C628 357 585 400 512 '+
            (402+5*dip)+' C443 400 405 361 402 281Z'),skin,ink,3.8);
        g.save();
        g.translate(0,16*dip);
        both(side => {
            oval(458,370-7*dip,15,13,'#c999a3');
            shape('M444 276 Q456 268 472 272', null,ink,1.7);
            eye(side,side<0?p.ParamEyeROpen:p.ParamEyeLOpen,p.ParamPalmGaze,p.ParamSmile,p.lookAt||0);
        });
        oval(508,366-3*dip,1.4,1.4,ink);
        draw(new Path2D('M503 '+(382-8*dip)+' q7 '+(5+4*p.ParamSmile)+' 14 0'),null,ink,2.6);
        g.restore();
        const bang=10*dip+6*lag;
        draw(new Path2D('M443 398 Q415 374 398 331 C374 267 398 193 461 167 C518 141 594 167 622 221 Q659 303 599 386 Q586 402 578 399 L592 '+
            (320+bang*.45)+' Q575 285 540 '+(242+bang)+' L526 '+(335+bang)+
            ' Q492 '+(312+bang)+' 471 '+(243+bang)+' Q446 274 424 '+(309+bang*.45)+' Q426 345 443 398Z'),teal,ink,3.8);
        shape('M396 243 Q424 219 427 225 L431 237 L447 225 Q455 222 455 231 L429 251 Q424 254 420 235 L391 262Z','#b7c1c3',ink,0);
        shape('M491 189 Q492 180 499 177 Q500 184 491 189','#006771',ink,0);
        draw(new Path2D('M471 '+(244+bang)+' Q476 208 485 193 M540 '+(243+bang)+' L543 199 M424 312Q420 289 425 261 M592 320 Q598 294 594 273'),null,'#062033',2.2);
        both(() => {
            shape('M415 202 Q406 154 383 154 Q375 154 371 171 Q369 178 411 197 Q355 181 355 212 Q359 227 369 225 Q384 220 410 199',null,'#040509',12);
            shape('M404 201 Q378 226 370 270 L368 291 L355 299 L353 312 M360 218 Q336 254 331 285 L329 301 L321 309',null,ink,8.5);
        });
    }
    function render(p) {
        const dip=p.ParamNod, lag=p.ParamFollow, breath=-3*p.ParamBreath;
        const roll=-.036 + .038*p.ParamAngleZ, bob=breath+8*dip+4*lag;
        const sway=3*p.ParamHairRoot;
        g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,384,384);
        g.scale(384/870,384/870);g.translate(-77,-86);
        g.lineJoin=g.lineCap='round';
        both(side=>{
            // Transform the roots around the same pivot as the head. The
            // seated tips rest on the shelf and lag behind at mid-length.
            const a=-side*roll, c=Math.cos(a), s=Math.sin(a);
            const rootX=512-94*c+198*s-side*sway, rootY=402-94*s-198*c+bob;
            const mid=329-side*(sway+6*p.ParamHairEnd)-5*lag;
            const tip=211-3*lag;
            draw(new Path2D('M'+rootX+' '+rootY+' Q'+(340+100*s)+' '+(rootY-52)+' '+(342+100*s)+' '+(296+bob)+
                ' Q'+(mid-10)+' 410 '+mid+' 603 L'+(mid-45)+' 657 Q'+tip+' 671 '+tip+' 677 Q290 678 '+(mid-4)+' 672 Q376 649 '+(mid+42)+' 616 Q397 516 '+(405+60*s)+' 352 L'+(rootX+12)+' '+(rootY+22)+'Z'),teal,ink,4);
            draw(new Path2D('M'+(tip+2)+' 675 Q252 669 '+(mid-45)+' 658 L'+(mid-1)+' 607 L'+(mid-1)+' 650 Q'+(mid-31)+' 675 '+(tip+2)+' 675'),'#075080',ink,0);
        });
        g.save();body(lag,breath);g.restore();
        g.translate(512+sway,402+bob);g.rotate(roll);g.translate(-512,-402);
        head(p,dip,lag);
        if (!canvas.isConnected) sprite.append(canvas);
    }
    return {render, hide:()=>canvas.remove()};
}
