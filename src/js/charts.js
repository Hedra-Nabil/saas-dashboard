// colors
var blue = '#3E6BEC';
var blueOpacity = 'rgba(62,107,236, .2)';
var white = '#ffffff';
var whiteOpacity = 'rgba(255,255,255, .2)';
var yellow = '#FDDE69';
var yellowOpacity = 'rgba(253,222,105, .2)';
var green = '#62CA76';
var greenOpacity = 'rgba(98,202,118, .2)';
var red = '#E45851';
var gray = '#7F85A2';
var borderColor = "#F7F7F7";

// charts
Apex.chart = {
  fontFamily: 'SF Pro Display, sans-serif',
  fontSize: 12,
  foreColor: gray
};

// chart sessions overview
(function(){
  var options = {
    labels: ['9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'],
    series: [{
      data: [335, 444, 556, 430, 282, 333, 410, 490, 487, 615, 558, 635]
    }],
    colors:[green],
    chart: {
      height: '100%',
      type: 'area',
      toolbar: {
        show: false
      }
    },
    grid: {
      borderColor: borderColor,
      strokeDashArray: 0,
      xaxis: {
        lines: {
          show: true
        }
      },  
      yaxis: {
        lines: {
          show: false
        }
      },  
      padding: {
        top: 0,
        left: 15,
        right: 0,
        bottom: 0
      }
    },
    stroke: {
      width: 3,
      curve: 'smooth'
    },
    xaxis: {
      axisBorder: {
        show: false
      },
      axisTicks: {
        show: false
      },
      tooltip: {
        enabled: false
      }
    },
    yaxis: {
      show: false
    },
    legend: {
      show: false
    },
    dataLabels: {
      enabled: false
    },
    markers: {
      strokeWidth: 0
    }
  };

  var chart = document.querySelector('#chart-sessions-overview');
  if (chart != null) {
    new ApexCharts(chart, options).render();
  }
}());

// chart new users
(function(){
  var options = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
    series: [{
      name: 'Users',
      data: [442, 380, 425, 460, 509, 463, 437, 533, 470]
    }],
    colors:[red],
    chart: {
      height: '100%',
      type: 'area',
      toolbar: {
        show: false
      },
      sparkline: {
        enabled: true
      }
    },
    grid: {
      borderColor: borderColor,
      strokeDashArray: 0,
      xaxis: {
        lines: {
          show: true
        }
      },  
      yaxis: {
        lines: {
          show: false
        }
      }
    },
    stroke: {
      width: 2,
      curve: 'smooth'
    },
    xaxis: {
      axisBorder: {
        show: false
      },
      axisTicks: {
        show: false
      }
    },
    legend: {
      show: false
    },
    dataLabels: {
      enabled: false
    },
    tooltip: {
      enabled: false
    },
  };

  var chart = document.querySelector('#chart-new-users');
  if (chart != null) {
    new ApexCharts(chart, options).render();
  }
}());

// chart bounce rate
(function(){
  var options = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
    series: [{
      name: 'Bounce rate',
      data: [442, 380, 425, 460, 509, 463, 437, 533, 470]
    }],
    colors:[yellow],
    chart: {
      height: '100%',
      type: 'area',
      toolbar: {
        show: false
      },
      sparkline: {
        enabled: true
      }
    },
    grid: {
      borderColor: borderColor,
      strokeDashArray: 0,
      xaxis: {
        lines: {
          show: true
        }
      },  
      yaxis: {
        lines: {
          show: false
        }
      }
    },
    stroke: {
      width: 2,
      curve: 'smooth'
    },
    xaxis: {
      axisBorder: {
        show: false
      },
      axisTicks: {
        show: false
      }
    },
    legend: {
      show: false
    },
    dataLabels: {
      enabled: false
    },
    tooltip: {
      enabled: false
    },
  };

  var chart = document.querySelector('#chart-bounce-rate');
  if (chart != null) {
    new ApexCharts(chart, options).render();
  }
}());

// chart returning customers area
(function(){
  var options = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
    series: [{
      name: 'Users',
      data: [442, 380, 425, 460, 509, 463, 437, 533, 470]
    }],
    colors:[blue],
    chart: {
      height: '100%',
      type: 'area',
      toolbar: {
        show: false
      },
      sparkline: {
        enabled: true
      }
    },
    grid: {
      borderColor: borderColor,
      strokeDashArray: 0,
      xaxis: {
        lines: {
          show: true
        }
      },  
      yaxis: {
        lines: {
          show: false
        }
      }
    },
    stroke: {
      width: 2,
      curve: 'smooth'
    },
    xaxis: {
      axisBorder: {
        show: false
      },
      axisTicks: {
        show: false
      }
    },
    legend: {
      show: false
    },
    dataLabels: {
      enabled: false
    },
    tooltip: {
      enabled: false
    },
  };

  var chart = document.querySelector('#chart-returning-customers-area');
  if (chart != null) {
    new ApexCharts(chart, options).render();
  }
}());

// chart sessions by device
(function(){
  var options = {
    series: [63, 37],
    colors:[white, whiteOpacity],
    chart: {
      height: '100%',
      type: 'donut',
    },
    plotOptions: {
      pie: {
        donut: {
          size: '75%',
          polygons: {
             strokeWidth: 0
           }
        },
        expandOnClick: false
      }
    },
    dataLabels: {
      enabled: false
    },
    legend: {
      show: false
    },
    tooltip: {
      enabled: false
    }
  };

  var chart = document.querySelector('#chart-sessions-by-device');
  if (chart != null) {
    new ApexCharts(chart, options).render();
  }
}());

// chart page views
(function(){
  var options = {
    labels: ['-55min', '-50min', '-45min', '-40min', '-35min', '-30min', '-25min', '-20min', '-15min', '-10min', '-5min', '-1min'],
    series: [{
      name: 'Direct',
      data: [27, 44, 18, 8, 45, 24, 36, 7, 50, 23, 20, 15]
    }, {
      name: 'Referral',
      data: [40, 42, 64, 62, 43, 25, 25, 74, 37, 60, 60, 32]
    }, {
      name: 'Organic Search',
      data: [33, 14, 18, 30, 12, 51, 39, 19, 13, 17, 20, 53]
    }],
    colors:[red, blue, green],
    chart: {
      height: '100%',
      type: 'bar',
      stacked: true,
      stackType: '100%',
      toolbar: {
        show: false
      }
    },
    grid: {
      show: false
    },
    stroke: {
      curve: 'smooth'
    },
    dataLabels: {
      enabled: false
    },
    plotOptions: {
      bar: {
        columnWidth: '17%'
      },
    },
    legend: {
      show: false
    },
    tooltip: {
      x: {
        show: false
      },
      shared: true
    },
    xaxis: {
      axisBorder: {
        show: false
      },
      axisTicks: {
        show: false
      },
      tooltip: {
        enabled: false
      }
    },
    yaxis: {
      show: false
    }
  };

  var chart = document.querySelector('#chart-page-views');
  if (chart != null) {
    new ApexCharts(chart, options).render();
  }
}());

// chart returning customers
(function(){
  var options = {
      series: [51],
      chart: {
      height: '100%',
      type: 'radialBar',
    },
    plotOptions: {
      radialBar: {
        hollow: {
          size: '58%',
        },
        track: {
          background: yellowOpacity,
          margin: 0
        },
        dataLabels: {
          show: false
        }
      },
    },
    fill: {
      colors: yellow
    }
  };

  var chart = document.querySelector('#chart-returning-customers');
  if (chart != null) {
    new ApexCharts(chart, options).render();
  }
}());

// chart new customers
(function(){
  var options = {
      series: [39],
      chart: {
      height: '100%',
      type: 'radialBar',
    },
    plotOptions: {
      radialBar: {
        hollow: {
          size: '58%',
        },
        track: {
          background: blueOpacity,
          margin: 0
        },
        dataLabels: {
          show: false
        }
      },
    },
    fill: {
      colors: blue
    }
  };

  var chart = document.querySelector('#chart-new-customers');
  if (chart != null) {
    new ApexCharts(chart, options).render();
  }
}());

// chart bounce rate cirlce
(function(){
  var options = {
      series: [73],
      chart: {
      height: '100%',
      type: 'radialBar',
    },
    plotOptions: {
      radialBar: {
        hollow: {
          size: '58%',
        },
        track: {
          background: greenOpacity,
          margin: 0
        },
        dataLabels: {
          show: false
        }
      },
    },
    fill: {
      colors: green
    }
  };

  var chart = document.querySelector('#chart-bounce-rate-cirlce');
  if (chart != null) {
    new ApexCharts(chart, options).render();
  }
}());

// chart trafic channel
(function(){
  var options = {
    labels: ['9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'],
    series: [{
      name: 'Direct',
      data: [335, 444, 556, 430, 282, 333, 410, 490, 487, 615, 558, 635]
    }, {
      name: 'Organic Search',
      data: [535, 644, 486, 480, 322, 383, 444, 470, 387, 465, 518, 585]
    }],
    colors:[red, green],
    chart: {
      height: '100%',
      type: 'area',
      toolbar: {
        show: false
      }
    },
    grid: {
      borderColor: borderColor,
      strokeDashArray: 0,
      xaxis: {
        lines: {
          show: true
        }
      },  
      yaxis: {
        lines: {
          show: false
        }
      },  
      padding: {
        top: 0,
        left: 15,
        right: 0,
        bottom: 0
      }
    },
    stroke: {
      width: 2,
      curve: 'smooth'
    },
    xaxis: {
      axisBorder: {
        show: false
      },
      axisTicks: {
        show: false
      },
      tooltip: {
        enabled: false
      }
    },
    yaxis: {
      show: false
    },
    legend: {
      show: false
    },
    dataLabels: {
      enabled: false
    },
    markers: {
      strokeWidth: 0
    }
  };

  var chart = document.querySelector('#chart-trafic-channel');
  if (chart != null) {
    new ApexCharts(chart, options).render();
  }
}());