(function ($) {
    $(document).ready(function () {
        // Scroll to Top
        jQuery(".scrolltotop").click(function () {
            jQuery("html").animate({ scrollTop: "0px" }, 400);
            return false;
        });

        jQuery(window).scroll(function () {
            var upto = jQuery(window).scrollTop();
            if (upto > 500) {
                jQuery(".scrolltotop").fadeIn();
            } else {
                jQuery(".scrolltotop").fadeOut();
            }
            if (upto > 5) {
                jQuery(".site-header").addClass("sticky-header");
            } else {
                jQuery(".site-header").removeClass("sticky-header");
            }
        });

        $(".navbar a , .footer-quick-links a").click(function (event) {
            var target = $(this).attr("href");
            if (target.startsWith("#")) {
                event.preventDefault();
                var offset = 82;
        
                $("html, body").animate(
                    {
                        scrollTop: $(target).offset().top - offset,
                    },
                    800
                );
            }
        });
        

        $(".review-slider").owlCarousel({
            loop: true,
            margin: 10,
            center: true,
            nav: false,
            responsive: {
                0: { items: 1 },
                768: { items: 2 },
                992: { items: 2.5 },
                1200: { items: 3 },
            },
        });

        $(document).ready(function () {
            $(".faq-accordion-header").click(function () {
                $(".faq-accordion-items").removeClass("active");
                $(".faq-accordion-content").slideUp();

                $(this).parent().toggleClass("active");
                $(this).next(".faq-accordion-content").slideDown();
            });
        });

        // DASHBOARD PAGE JS

        jQuery(".sidebar-nav ul li").click(function () {
            jQuery(".sidebar-nav ul li").removeClass("active");
            jQuery(this).addClass("active");
        });

        // today date js

        var today = new Date();
        var formattedDate = today.toLocaleDateString();
        $("#today-date").text(formattedDate);
        var today = new Date();
        var day = today.getDate();
        var monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        var month = monthNames[today.getMonth()];
        var year = today.getFullYear();

        var formattedDate = day + " " + month + " " + year;
        $("#today-date").text(formattedDate);

        // nav toggle js

        $(".menu-toggle-btn").click(function () {
            $(".sidebar").addClass("sidenav-collape");
            $(".dashboard-body").addClass("overlay");
        });
        $(document).click(function (e) {
            if (!$(e.target).closest(".sidebar").length && !$(e.target).closest(".menu-toggle-btn").length) {
                $(".sidebar").removeClass("sidenav-collape");
                $(".dashboard-body").removeClass("overlay");
            }
        });
    });
})(jQuery);

// compreession chart

const chartDom = document.getElementById("chart");
const myChart = echarts.init(chartDom);

// Chart data and options
const option = {
    tooltip: {
        trigger: "axis",
        axisPointer: {
            type: "line",
            lineStyle: {
                color: "rgba(0, 0, 0, 0.5)",
                width: 2,
            },
        },
        backgroundColor: "rgba(255, 255, 255, 0.9)",
        borderColor: "#ccc",
        borderWidth: 1,
        padding: 10,
        textStyle: {
            color: "#333",
        },
    },
    xAxis: {
        type: "category",
        data: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        axisLine: {
            show: false, // Hide X-axis line
        },
        axisTick: {
            show: false, // Hide X-axis ticks
        },
        splitLine: {
            show: true,
            lineStyle: {
                type: "dashed", // Dashed grid lines for X-axis
                color: "rgba(0, 0, 0, 0.1)",
            },
        },
    },
    yAxis: {
        type: "value",
        axisLine: {
            show: false, // Hide Y-axis line
        },
        axisTick: {
            show: false, // Hide Y-axis ticks
        },
        splitLine: {
            show: true,
            lineStyle: {
                type: "dashed", // Dashed grid lines for Y-axis
                color: "rgba(0, 0, 0, 0.1)",
            },
        },
        axisLabel: {
            formatter: function (value) {
                return value + "m"; // Add "m" to Y-axis values
            },
        },
    },
    series: [
        {
            name: "",
            type: "line",
            data: [60, 45, 50, 40, 65, 55, 70],
            itemStyle: {
                color: "#03A9FF", // Teal color
            },
            lineStyle: {
                width: 3,
                shadowColor: "#03A9FF", // Shadow color matching line color
                shadowBlur: 15,
                shadowOffsetY: 0,
            },
            smooth: true, // Smooth line
        },
        {
            name: "",
            type: "line",
            data: [10, 20, 30, 15, 35, 45, 65],
            itemStyle: {
                color: "#5583FF",
            },
            lineStyle: {
                width: 3,
                shadowColor: "#5583FF",
                shadowBlur: 15,
                shadowOffsetY: 0,
            },
            smooth: true,
        },
    ],
};

// Set the chart options
myChart.setOption(option);

// chart two

const chartDom2 = document.getElementById("chart2");
const myChart2 = echarts.init(chartDom2);

const option2 = {
    tooltip: {
        trigger: "item",
        axisPointer: {
            type: "shadow", // Show shadow pointer on hover
        },
        backgroundColor: "rgba(255, 255, 255, 0.9)",
        borderColor: "#ccc",
        borderWidth: 1,
        padding: 10,
        textStyle: {
            color: "#333",
        },
    },
    xAxis: {
        type: "category",
        data: ["Mon", "", "Tue", "", "Wed", "", "Thu", "", "Fri", "", "Sat", "", "Sun"], // 14 categories (each day repeated)
        axisLine: {
            show: false,
        },
        axisTick: {
            show: false,
        },
    },
    yAxis: {
        type: "value",
        axisLine: {
            show: false,
        },
        axisTick: {
            show: false,
        },
        axisLabel: {
            formatter: function (value) {
                return value;
            },
        },
        splitLine: {
            show: true,
            lineStyle: {
                type: "dashed",
                color: "rgba(0, 0, 0, 0.1)",
            },
        },
    },
    series: [
        {
            type: "bar",
            data: [60, 40, 35, 65, 65, 40, 37, 65, 43, 40, 60, 37, 55],
            itemStyle: {
                color: function (params) {
                    const colors = [
                        "#118DFF",
                        "#5BC0BE",
                        "#03A9FF",
                        "rgba(91, 192, 190, 0.70)",
                        "rgba(17, 141, 255, 0.70)",
                        "rgba(17, 141, 255, 0.70)",
                        "rgba(3, 169, 255, 0.40)",
                        "#03A9FF",
                        "rgba(3, 169, 255, 0.40)",
                        "#0068FF",
                        "#0068FF",
                        "rgba(3, 169, 255, 0.40)",
                        "rgba(91, 192, 190, 0.70)",
                    ];
                    return colors[params.dataIndex];
                },
                barBorderRadius: [5, 5, 5, 5], // Add border-radius to bars
            },
        },
    ],
};

// Set the second chart options (Bar chart)
myChart2.setOption(option2);

// chart 3

const chartDom3 = document.getElementById("chart3");
const myChart3 = echarts.init(chartDom3);

const option3 = {
    tooltip: { trigger: "item" },
    legend: {
        show: false,
    },
    series: [
        {
            name: "Data Breakdown",
            type: "pie",
            radius: ["0%", "55%"],
            avoidLabelOverlap: false,
            label: {
                show: true,
                position: "outside",
                formatter: "{c} ({d}%)",
                fontSize: 14,
                fontWeight: "normal",
            },
            emphasis: {
                label: {
                    show: true,
                    fontSize: 16,
                    fontWeight: "normal",
                },
            },
            labelLine: { show: true },
            itemStyle: {
                color: function (params) {
                    // Custom colors for each slice
                    const colors = ["#00AAFF", "#5581FF", "#28A745", "#F4D03F"]; // Replace with your preferred colors
                    return colors[params.dataIndex]; // Map each slice to a color
                },
            },
            data: [
                { value: 55, name: "Space Saved A" },
                { value: 25, name: "Space Saved B" },
                { value: 25, name: "Space Saved C" },
                { value: 20, name: "Space Saved D" },
            ],
        },
    ],
};

myChart3.setOption(option3);

// ====== MAKE CHART RESPONSIVE ======
window.addEventListener("resize", function () {
    myChart3.resize();
});
