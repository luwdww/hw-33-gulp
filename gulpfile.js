const gulp = require("gulp");
const sass = require("gulp-sass")(require("sass"));
const autoprefixer = require("gulp-autoprefixer").default;
const cleanCSS = require("gulp-clean-css");
const sourcemaps = require("gulp-sourcemaps");
const browserSync = require("browser-sync").create();

const paths = {
  scss: "src/scss/**/*.scss",
  css: "src/css",
  html: "src/*.html",
};

function styles() {
  return gulp
    .src(paths.scss)
    .pipe(sourcemaps.init())
    .pipe(sass({ outputStyle: "expanded" }).on("error", sass.logError))
    .pipe(autoprefixer())
    .pipe(cleanCSS())
    .pipe(sourcemaps.write("."))
    .pipe(gulp.dest(paths.css))
    .pipe(browserSync.stream());
}


function serve() {
  browserSync.init({
    server: {
      baseDir: "src",
    },
  });

  gulp.watch(paths.scss, styles);
  gulp.watch(paths.html).on("change", browserSync.reload);
}

exports.styles = styles;
exports.serve = gulp.series(styles, serve);