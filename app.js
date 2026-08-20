const thumbs = document.querySelectorAll('.thumb');
const displayedPhoto = document.getElementById('displayedPhoto');
const defaultPhotoSrc = displayedPhoto.src;
const defaultPhotoAlt = displayedPhoto.alt;

// Đổi ảnh lớn theo ảnh thu nhỏ đang được trỏ tới hoặc đang focus
function showFullPhoto(event) {
  displayedPhoto.src = event.target.dataset.full;
  displayedPhoto.alt = event.target.alt;
}

// Quay lại ảnh mặc định khi không còn trỏ/focus vào ảnh thu nhỏ nào
function resetPhoto() {
  displayedPhoto.src = defaultPhotoSrc;
  displayedPhoto.alt = defaultPhotoAlt;
}

for (let i = 0; i < thumbs.length; i += 1) {
  // Sự kiện chuột — giữ nguyên như mẫu ban đầu, không xoá
  thumbs[i].addEventListener('mouseover', showFullPhoto);
  thumbs[i].addEventListener('mouseleave', resetPhoto);

  // Sự kiện bàn phím — cùng mẫu với mouseover/mouseleave, để người dùng
  // điều hướng bằng Tab cũng có trải nghiệm tương đương với dùng chuột
  thumbs[i].addEventListener('focus', showFullPhoto);
  thumbs[i].addEventListener('blur', resetPhoto);
}

// Hàm mới: thêm thuộc tính tabindex cho từng ảnh thu nhỏ để chúng
// có thể nhận focus bằng phím Tab (mặc định thẻ <img> không focus được).
// Được thêm bằng JavaScript theo yêu cầu — không hard-code trong HTML.
function addTabIndex() {
  console.log('addTabIndex đã được kích hoạt'); // xác nhận sự kiện onload đã chạy hàm này

  for (let i = 0; i < thumbs.length; i += 1) {
    thumbs[i].setAttribute('tabindex', '0');
  }
}

// Chạy addTabIndex ngay khi trang tải xong
window.addEventListener('load', addTabIndex);
