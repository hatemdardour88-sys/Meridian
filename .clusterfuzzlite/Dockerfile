# ClusterFuzzLite build image for the Jazzer.js fuzz targets in fuzz/ (see fuzz/README.md).
# Ubuntu 24.04, see project.yaml. Pinned by digest; Dependabot (docker, /.clusterfuzzlite) proposes new ones.
FROM gcr.io/oss-fuzz-base/base-builder-javascript:ubuntu-24-04@sha256:585d97335a3ccaa8c298b3397f479f0a3801d3873a0b74c9f7fce411d0e0a917
COPY . $SRC/meridian
WORKDIR $SRC/meridian
COPY .clusterfuzzlite/build.sh $SRC/
