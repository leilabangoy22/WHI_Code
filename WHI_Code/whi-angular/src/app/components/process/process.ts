import { Component } from '@angular/core';

@Component({
  selector: 'app-process',
  templateUrl: './process.html',
})
export class Process {
  protected readonly steps = [
    {
      number: '01',
      title: 'Share Your Vision',
      text: 'Tell us about your space, your goals, and what you want to achieve.',
    },
    {
      number: '02',
      title: 'Plan the Work',
      text: 'Discuss your renovation needs, priorities, and project requirements.',
    },
    {
      number: '03',
      title: 'Bring It to Life',
      text: 'Move forward with care, quality workmanship, and professional project management.',
    },
  ];
}
