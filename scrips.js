 let boxes = document.querySelectorAll(".box");
      let reset = document.querySelector("#resetbtn");
      let newgame = document.querySelector(".winningcontainer");
      let msg = document.querySelector(".msg");
      let btn = document.querySelector(".new-game");

      let turn0 = true;
      let gameOver = false;

      const winpattern = [
        [0, 1, 2],
        [0, 3, 6],
        [0, 4, 8],
        [1, 4, 7],
        [2, 5, 8],
        [2, 4, 6],
        [3, 4, 5],
        [6, 7, 8],
      ];

      const resetgame = () => {
        enable();
        if (newgame) newgame.classList.add("hide"); // hide popup
        if (msg) {
          msg.innerText = "";
          msg.classList.remove("hide"); // ensure it's not stuck hidden (safe)
        }
        gameOver = false;
        turn0 = true; // <- reset starting player
      };

      boxes.forEach((box) => {
        box.addEventListener("click", () => {
          if (gameOver) return; // guard if game ended
          if (box.innerText !== "") return; // extra safety

          console.log("box was clicked");
          if (turn0) {
            box.innerText = "0";
            turn0 = false;
          } else {
            box.innerText = "X";
            turn0 = true;
          }
          box.disabled = true;

          checkwinner();
        });
      });

      const disable = () => {
        for (let box of boxes) {
          box.disabled = true;
        }
      };

      const enable = () => {
        for (let box of boxes) {
          box.disabled = false;
          box.innerText = "";
        }
      };

      const showWinner = (winner) => {
        gameOver = true;

        // show message safely
        if (msg) {
          msg.innerText = `${winner} is the winner`;
          msg.classList.remove("hide");
        }
        if (newgame) newgame.classList.remove("hide");

        // disable remaining boxes (prevent further clicks)
        disable();
      };

      const checkwinner = () => {
        for (let pattern of winpattern) {
          let pos1 = boxes[pattern[0]].innerText;
          let pos2 = boxes[pattern[1]].innerText;
          let pos3 = boxes[pattern[2]].innerText;

          // ensure all three are filled before comparing
          if (pos1 !== "" && pos2 !== "" && pos3 !== "") {
            if (pos1 === pos2 && pos2 === pos3) {
              console.log("Winner", pos1);
              showWinner(pos1);
              return;
            }
          }
        }

        let allFilled = Array.from(boxes).every((b) => b.innerText !== "");
        if (allFilled && !gameOver) {
          if (msg) msg.innerText = "It's a draw!";
          if (newgame) newgame.classList.remove("hide");
          gameOver = true;
          disable();
        }
      };

      if (reset) reset.addEventListener("click", resetgame);
      if (btn) btn.addEventListener("click", resetgame);