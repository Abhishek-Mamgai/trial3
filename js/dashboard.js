/* =============================================
   FoodConnect — Dashboard Role Switching
   Toggles between Donor, Volunteer, NGO panels
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  const roleSwitcher = document.getElementById('roleSwitcher');
  const donorDash = document.getElementById('donorDashboard');
  const volunteerDash = document.getElementById('volunteerDashboard');
  const ngoDash = document.getElementById('ngoDashboard');

  if (!roleSwitcher) return;

  const dashboards = { donor: donorDash, volunteer: volunteerDash, ngo: ngoDash };
  const buttons = roleSwitcher.querySelectorAll('.role-switch-btn');

  function switchRole(role) {
    // Hide all
    Object.values(dashboards).forEach(d => {
      if (d) {
        d.style.display = 'none';
        d.style.opacity = '0';
      }
    });

    // Activate button
    buttons.forEach(btn => btn.classList.remove('active'));
    const activeBtn = roleSwitcher.querySelector(`[data-role="${role}"]`);
    if (activeBtn) activeBtn.classList.add('active');

    // Show selected
    const target = dashboards[role];
    if (target) {
      target.style.display = 'block';
      // Trigger entrance animation
      requestAnimationFrame(() => {
        target.style.transition = 'opacity 0.4s ease';
        target.style.opacity = '1';
      });

      // Re-observe animate-on-scroll children
      const animEls = target.querySelectorAll('.animate-on-scroll, .fade-in, .slide-left, .slide-right, .scale-in');
      animEls.forEach(el => {
        el.classList.remove('in-view');
        setTimeout(() => {
          el.classList.add('in-view');
        }, 100);
      });
    }

    localStorage.setItem('fc_role', role);
  }

  // Button clicks
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      switchRole(btn.getAttribute('data-role'));
    });
  });

  // Load saved role
  const savedRole = localStorage.getItem('fc_role') || 'donor';
  switchRole(savedRole);

  /* ---------- Food form submission (simulated) ---------- */
  const foodForm = document.getElementById('foodForm');
  if (foodForm) {
    foodForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = foodForm.querySelector('button[type="submit"]');
      const originalHTML = btn.innerHTML;
      btn.innerHTML = '✓ Listing Published!';
      btn.style.background = 'var(--emerald-700)';
      btn.disabled = true;

      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.background = '';
        btn.disabled = false;
        foodForm.reset();
      }, 2500);
    });
  }

  /* ---------- Request form submission (simulated) ---------- */
  const requestForm = document.getElementById('requestForm');
  if (requestForm) {
    requestForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = requestForm.querySelector('button[type="submit"]');
      const originalHTML = btn.innerHTML;
      btn.innerHTML = '✓ Request Submitted!';
      btn.style.background = 'var(--emerald-700)';
      btn.disabled = true;

      setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.background = '';
        btn.disabled = false;
        requestForm.reset();
      }, 2500);
    });
  }

  /* ---------- Photo upload simulation ---------- */
  const photoUpload = document.getElementById('photoUpload');
  if (photoUpload) {
    photoUpload.addEventListener('click', () => {
      // Simulate a file upload
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (ev) => {
            photoUpload.classList.add('has-image');
            photoUpload.innerHTML = `<img src="${ev.target.result}" alt="Food preview">`;
          };
          reader.readAsDataURL(file);
        }
      });
      input.click();
    });
  }

  /* ---------- Pickup accept button (simulated) ---------- */
  document.querySelectorAll('.pickup-actions .btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const item = this.closest('.pickup-item');
      this.textContent = 'Accepted ✓';
      this.style.background = 'var(--emerald-700)';
      this.disabled = true;

      setTimeout(() => {
        item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        item.style.opacity = '0';
        item.style.transform = 'translateX(20px)';
        setTimeout(() => {
          item.style.height = item.offsetHeight + 'px';
          requestAnimationFrame(() => {
            item.style.height = '0';
            item.style.padding = '0';
            item.style.margin = '0';
            item.style.overflow = 'hidden';
          });
        }, 400);
      }, 1000);
    });
  });

});
