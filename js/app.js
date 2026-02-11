const buttonts = document.querySelectorAll(".button");
const toast = document.querySelector(".toast");
const toastIcon = document.querySelector(".toast-icon");
const progress = document.querySelector(".proccess");
const toastMessage = document.querySelector(".toast-message");

buttonts.forEach(function (button) {
  button.addEventListener("click", function (event) {
    const toastType = event.target.dataset.type;
    toast.style.display = "block";

    switch (toastType) {
      case "success": {
        toast.className = `toast success`;
        toastIcon.innerHTML = `<i class="fas fa-check-circle"></i>`;
        toastMessage.innerHTML = "لاگین با موفقیت انجام شد";

        break;
      }
      case "warning": {
        toast.className = `toast warning`;
        toastIcon.innerHTML = `<i class="fas fa-exclamation-circle"></i>`;
        toastMessage.innerHTML = "لطفا عکس پروفایل خود را آپلود کنید";

        break;
      }

      case "info": {
        toast.className = `toast info`;
        toastIcon.innerHTML = `<i class="fas fa-info-circle"></i>`;
        toastMessage.innerHTML = "شما 5 پیام نخوانده دارید";

        break;
      }
      case "danger": {
        toast.className = `toast danger`;
        toastIcon.innerHTML = `<i class="fas fa-exclamation-triangle"></i>`;
        toastMessage.innerHTML = "اطلاعات وارد شده صحیح نمی‌باشند";

        break;
      }

      default: {
        toast.className = `toast success`;
        toastIcon.innerHTML = `<i class="fas fa-check-circle"></i>`;
      }
    }

    setTimerToToast();
  });
});

function setTimerToToast() {
  let progressSteps = 0;

  const progressInterval = setInterval(function () {
    progressSteps++;
    progress.style.width = `${progressSteps}%`;

    if (progressSteps > 110) {
      progress.style.width = "1%";
      toast.style.display = "none";
      clearInterval(progressInterval);
    }
  }, 50);
}
