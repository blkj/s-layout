import { Component, Host, h } from '@stencil/core';

@Component({
  tag: 'lay-main',
  styleUrl: 'lay-main.css',
  shadow: true,
})
export class LayMain {
  render() {
    return (
      <Host>
        <slot></slot>
      </Host>
    );
  }
}
