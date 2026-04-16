$(document).ready(function () {
    // 1. FAQ ACCORDION (jQuery UI)
    if ($("#faq-accordion").length) {
        $("#faq-accordion").accordion({
            collapsible: true,
            heightStyle: "content",
            active: false
        });
    }

    // 2. HAMBURGER MENU
    $(".menu-toggle").on("click", function () {
        $("nav, .menu-toggle").toggleClass("active");
    });

    // 3. COMMON MODAL FUNCTION
    function showSuccessModal() {
        $('#successModal').fadeIn();
        $('.close, #modalOk').on('click', function () {
            $('#successModal').fadeOut();
        });
    }

    // 4. CONTACT FORM VALIDATION
    $('#contactForm').on('submit', function (e) {
        e.preventDefault();
        let valid = true;
        $('.error-msg').remove();

        let fname = $('#fname').val().trim();
        let lname = $('#lname').val().trim();
        let email = $('#email').val().trim();
        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (fname.length < 2 || !/^[a-zA-Z]+$/.test(fname)) {
            valid = false;
            $('#fname').after('<span class="error-msg">Valid first name required.</span>');
        }
        if (lname.length < 2 || !/^[a-zA-Z]+$/.test(lname)) {
            valid = false;
            $('#lname').after('<span class="error-msg">Valid last name required.</span>');
        }
        if (!emailPattern.test(email)) {
            valid = false;
            $('#email').after('<span class="error-msg">Valid email required.</span>');
        }
        if ($('#course').val() === "") {
            valid = false;
            $('#course').after('<span class="error-msg">Select a course.</span>');
        }
        if ($('#message').val().trim().length < 10) {
            valid = false;
            $('#message').after('<span class="error-msg">Message min 10 chars.</span>');
        }

        if (valid) {
            showSuccessModal();
            $(this)[0].reset();
        }
    });

    // 5. ADMISSION FORM VALIDATION
    $('#admissionForm').on('submit', function (e) {
        e.preventDefault();
        let valid = true;
        $('.error-msg').remove();

        const requiredFields = ['#fname', '#lname', '#dob', '#gender', '#pname', '#email', '#relation', '#prevschool', '#prevgrade', '#course'];
        
        requiredFields.forEach(field => {
            if ($(field).val().trim() === "") {
                valid = false;
                $(field).after('<span class="error-msg">Field required</span>');
            }
        });

        const phonePattern = /^\+?\d{10,15}$/;
        if (!phonePattern.test($('#phone').val().trim())) {
            valid = false;
            $('#phone').after('<span class="error-msg">Valid phone required</span>');
        }

        if (valid) {
            showSuccessModal();
            $(this)[0].reset();
        }
    });

    // 6. SCROLL REVEAL ANIMATION
    function reveal() {
        var reveals = $(".reveal");
        reveals.each(function () {
            var windowHeight = $(window).height();
            var elementTop = $(this)[0].getBoundingClientRect().top;
            var elementVisible = 150;

            if (elementTop < windowHeight - elementVisible) {
                $(this).addClass("active");
            }
        });
    }

    $(window).on("scroll", reveal);
    reveal(); // Run once on load
});