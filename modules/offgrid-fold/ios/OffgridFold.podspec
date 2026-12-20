Pod::Spec.new do |s|
  s.name           = 'OffgridFold'
  s.version        = '0.1.0'
  s.summary        = 'Where the fold of a folding phone is'
  s.description    = s.summary
  s.license        = 'GPL-3.0-or-later'
  s.author         = 'Offgrid contributors'
  s.homepage       = 'https://github.com/DevMoodie/offgrid'
  s.platforms      = { :ios => '16.4' }
  s.swift_version  = '5.9'
  s.source         = { git: 'https://github.com/DevMoodie/offgrid.git' }
  s.static_framework = true

  s.dependency 'ExpoModulesCore'

  s.source_files = '**/*.{h,m,swift}'
  s.pod_target_xcconfig = {
    'DEFINES_MODULE' => 'YES',
    'SWIFT_COMPILATION_MODE' => 'wholemodule'
  }
end
