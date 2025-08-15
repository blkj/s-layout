import { Component, Host, h } from '@stencil/core';

@Component({
  tag: 'lay-row',
  styleUrl: 'lay-row.css',
  shadow: true,
})
export class LayRow {
  render() {
    return (
      <Host>
        <slot></slot>
      </Host>
    );
  }
}
